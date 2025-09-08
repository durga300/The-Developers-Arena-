function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateNotePayload(body, opts = { isCreate: true }) {
  const isCreate = !!opts.isCreate;
  const errors = [];
  const value = {};

  if (isCreate || body.title !== undefined) {
    if (!isNonEmptyString(body.title)) {
      errors.push('title must be a non-empty string');
    } else if (body.title.trim().length > 200) {
      errors.push('title must be at most 200 characters');
    } else {
      value.title = body.title.trim();
    }
  }

  if (isCreate || body.content !== undefined) {
    if (body.content === undefined || body.content === null) {
      value.content = '';
    } else if (typeof body.content !== 'string') {
      errors.push('content must be a string');
    } else if (body.content.length > 2000) {
      errors.push('content must be at most 2000 characters');
    } else {
      value.content = body.content;
    }
  }

  if (errors.length) {
    return { error: errors.join('; '), value: null };
  }
  return { error: null, value };
}

module.exports = { validateNotePayload };


