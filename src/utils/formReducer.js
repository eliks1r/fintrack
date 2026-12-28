export const initialFormState = { fields: [], values: {}, errors: {}, submitted: null };
export const fieldTypes = ['text', 'email', 'number', 'select'];

export function validateFields(fields, values) {
  const errors = {};
  for (const field of fields) {
    const value = String(values[field.id] ?? '').trim();
    if (field.required && !value) errors[field.id] = 'Обязательное поле.';
    else if (value && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[field.id] = 'Введите корректный email.';
    else if (value && field.type === 'number' && !Number.isFinite(Number(value))) errors[field.id] = 'Введите число.';
    else if (value && field.type === 'select' && !field.options.includes(value)) errors[field.id] = 'Выберите вариант из списка.';
  }
  return errors;
}

export function formReducer(state, action) {
  switch (action.type) {
    case 'ADD_FIELD': {
      if (state.fields.some((field) => field.id === action.field.id)) return state;
      return { ...state, fields: [...state.fields, action.field], values: { ...state.values, [action.field.id]: '' }, errors: {}, submitted: null };
    }
    case 'REMOVE_FIELD': {
      const values = { ...state.values };
      const errors = { ...state.errors };
      delete values[action.id]; delete errors[action.id];
      return { ...state, fields: state.fields.filter((field) => field.id !== action.id), values, errors, submitted: null };
    }
    case 'UPDATE_FIELD': {
      const fields = state.fields.map((field) => field.id === action.id ? { ...field, ...action.changes, id: field.id } : field);
      const field = fields.find((item) => item.id === action.id);
      if (!field || !fieldTypes.includes(field.type)) return state;
      const old = state.fields.find((item) => item.id === action.id);
      const reset = field.type !== old.type || (field.type === 'select' && !field.options.includes(state.values[field.id]));
      return { ...state, fields, values: reset ? { ...state.values, [field.id]: '' } : state.values, errors: {}, submitted: null };
    }
    case 'UPDATE_VALUE':
      if (!state.fields.some((field) => field.id === action.id)) return state;
      return { ...state, values: { ...state.values, [action.id]: action.value }, errors: { ...state.errors, [action.id]: undefined }, submitted: null };
    case 'RESET_FORM':
      return { ...state, values: Object.fromEntries(state.fields.map((field) => [field.id, ''])), errors: {}, submitted: null };
    case 'SET_ERRORS':
      return { ...state, errors: action.errors, submitted: action.submitted ?? null };
    default: return state;
  }
}

export function createHistoryReducer(customReducer) {
  return function historyReducer(history, action) {
    if (action.type === 'UNDO') {
      if (!history.past.length) return history;
      return { past: history.past.slice(0, -1), present: history.past.at(-1), future: [history.present, ...history.future] };
    }
    if (action.type === 'REDO') {
      if (!history.future.length) return history;
      return { past: [...history.past, history.present], present: history.future[0], future: history.future.slice(1) };
    }
    // An external reducer can delegate to the default reducer or return undefined.
    const present = customReducer?.(history.present, action, formReducer) ?? formReducer(history.present, action);
    if (present === history.present) return history;
    if (action.type === 'SET_ERRORS') return { ...history, present };
    return { past: [...history.past, history.present].slice(-100), present, future: [] };
  };
}
