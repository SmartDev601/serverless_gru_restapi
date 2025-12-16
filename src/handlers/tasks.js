const { dynamoDb } = require('../utils/dynamodb');
const { success, error } = require('../utils/response');
const { getUserIdFromEvent } = require('../utils/auth');
const { v4: uuidv4 } = require('uuid');
const { PutCommand, GetCommand, UpdateCommand, DeleteCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');

const TASKS_TABLE = process.env.TASKS_TABLE;

// Create Task
const createTask = async (event) => {
  try {
    const userId = getUserIdFromEvent(event);
    const body = JSON.parse(event.body || '{}');
    const { title, description, priority = 'medium', dueDate } = body;

    if (!title || !title.trim()) {
      return error('Title is required', 400);
    }

    const taskId = uuidv4();
    const timestamp = new Date().toISOString();

    const task = {
      userId,
      taskId,
      title: title.trim(),
      description: description?.trim() || '',
      priority,
      dueDate: dueDate || null,
      status: 'pending',
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    await dynamoDb.send(new PutCommand({
      TableName: TASKS_TABLE,
      Item: task,
    }));

    return success(task, 201);
  } catch (err) {
    console.error('Error creating task:', err);
    return error(err.message || 'Failed to create task', 500);
  }
};

// Get Single Task
const getTask = async (event) => {
  try {
    const userId = getUserIdFromEvent(event);
    const taskId = event.pathParameters?.id;

    if (!taskId) {
      return error('Task ID is required', 400);
    }

    const result = await dynamoDb.send(new GetCommand({
      TableName: TASKS_TABLE,
      Key: { userId, taskId },
    }));

    if (!result.Item) {
      return error('Task not found', 404);
    }

    return success(result.Item);
  } catch (err) {
    console.error('Error getting task:', err);
    return error(err.message || 'Failed to get task', 500);
  }
};

// List Tasks
const listTasks = async (event) => {
  try {
    const userId = getUserIdFromEvent(event);
    const queryParams = event.queryStringParameters || {};
    const status = queryParams.status;
    const priority = queryParams.priority;

    let filterExpression = null;
    let expressionAttributeNames = {};
    let expressionAttributeValues = { ':userId': userId };

    if (status) {
      filterExpression = '#status = :status';
      expressionAttributeNames['#status'] = 'status';
      expressionAttributeValues[':status'] = status;
    }

    if (priority) {
      if (filterExpression) {
        filterExpression += ' AND #priority = :priority';
      } else {
        filterExpression = '#priority = :priority';
      }
      expressionAttributeNames['#priority'] = 'priority';
      expressionAttributeValues[':priority'] = priority;
    }

    const params = {
      TableName: TASKS_TABLE,
      KeyConditionExpression: 'userId = :userId',
      ExpressionAttributeValues: expressionAttributeValues,
      IndexName: 'userId-createdAt-index',
      ScanIndexForward: false, // Sort by createdAt descending
    };

    if (filterExpression) {
      params.FilterExpression = filterExpression;
      params.ExpressionAttributeNames = expressionAttributeNames;
    }

    const result = await dynamoDb.send(new QueryCommand(params));

    return success({
      tasks: result.Items || [],
      count: result.Items?.length || 0,
    });
  } catch (err) {
    console.error('Error listing tasks:', err);
    return error(err.message || 'Failed to list tasks', 500);
  }
};

// Update Task
const updateTask = async (event) => {
  try {
    const userId = getUserIdFromEvent(event);
    const taskId = event.pathParameters?.id;
    const body = JSON.parse(event.body || '{}');

    if (!taskId) {
      return error('Task ID is required', 400);
    }

    // First, get the existing task to ensure it exists and belongs to the user
    const existingTask = await dynamoDb.send(new GetCommand({
      TableName: TASKS_TABLE,
      Key: { userId, taskId },
    }));

    if (!existingTask.Item) {
      return error('Task not found', 404);
    }

    // Build update expression
    const updateExpressions = [];
    const expressionAttributeNames = {};
    const expressionAttributeValues = {};

    if (body.title !== undefined) {
      updateExpressions.push('#title = :title');
      expressionAttributeNames['#title'] = 'title';
      expressionAttributeValues[':title'] = body.title.trim();
    }

    if (body.description !== undefined) {
      updateExpressions.push('#description = :description');
      expressionAttributeNames['#description'] = 'description';
      expressionAttributeValues[':description'] = body.description?.trim() || '';
    }

    if (body.priority !== undefined) {
      updateExpressions.push('#priority = :priority');
      expressionAttributeNames['#priority'] = 'priority';
      expressionAttributeValues[':priority'] = body.priority;
    }

    if (body.status !== undefined) {
      updateExpressions.push('#status = :status');
      expressionAttributeNames['#status'] = 'status';
      expressionAttributeValues[':status'] = body.status;
    }

    if (body.dueDate !== undefined) {
      updateExpressions.push('dueDate = :dueDate');
      expressionAttributeValues[':dueDate'] = body.dueDate || null;
    }

    if (updateExpressions.length === 0) {
      return error('No fields to update', 400);
    }

    // Always update the updatedAt timestamp
    updateExpressions.push('#updatedAt = :updatedAt');
    expressionAttributeNames['#updatedAt'] = 'updatedAt';
    expressionAttributeValues[':updatedAt'] = new Date().toISOString();

    const result = await dynamoDb.send(new UpdateCommand({
      TableName: TASKS_TABLE,
      Key: { userId, taskId },
      UpdateExpression: `SET ${updateExpressions.join(', ')}`,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW',
    }));

    return success(result.Attributes);
  } catch (err) {
    console.error('Error updating task:', err);
    return error(err.message || 'Failed to update task', 500);
  }
};

// Delete Task
const deleteTask = async (event) => {
  try {
    const userId = getUserIdFromEvent(event);
    const taskId = event.pathParameters?.id;

    if (!taskId) {
      return error('Task ID is required', 400);
    }

    // First, verify the task exists and belongs to the user
    const existingTask = await dynamoDb.send(new GetCommand({
      TableName: TASKS_TABLE,
      Key: { userId, taskId },
    }));

    if (!existingTask.Item) {
      return error('Task not found', 404);
    }

    await dynamoDb.send(new DeleteCommand({
      TableName: TASKS_TABLE,
      Key: { userId, taskId },
    }));

    return success({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error('Error deleting task:', err);
    return error(err.message || 'Failed to delete task', 500);
  }
};

module.exports = {
  create: createTask,
  get: getTask,
  list: listTasks,
  update: updateTask,
  delete: deleteTask,
};

