import { createContext, useContext, useMemo, useReducer } from 'react';
import { createHistoryReducer, initialFormState, validateFields } from '../utils/formReducer.js';

const FormContext = createContext(null);
export function FormProvider({ children, reducer, initialState = initialFormState }) {
  const historyReducer = useMemo(() => createHistoryReducer(reducer), [reducer]);
  const [history, dispatch] = useReducer(historyReducer, { past: [], present: initialState, future: [] });
  const state = history.present;
  function addField() {
    dispatch({ type: 'ADD_FIELD', field: { id: crypto.randomUUID(), label: `Поле ${state.fields.length + 1}`, type: 'text', required: false, options: ['Вариант 1', 'Вариант 2'] } });
  }
  function submit() {
    const errors = validateFields(state.fields, state.values);
    const submitted = Object.keys(errors).length ? null : Object.fromEntries(state.fields.map((field) => [field.id, field.type === 'number' && String(state.values[field.id]).trim() !== '' ? Number(state.values[field.id]) : state.values[field.id]]));
    dispatch({ type: 'SET_ERRORS', errors, submitted });
  }
  return <FormContext.Provider value={{ ...state, dispatch, addField, submit,
    updateField: (id, changes) => dispatch({ type: 'UPDATE_FIELD', id, changes }),
    updateValue: (id, value) => dispatch({ type: 'UPDATE_VALUE', id, value }),
    removeField: (id) => dispatch({ type: 'REMOVE_FIELD', id }),
    resetForm: () => dispatch({ type: 'RESET_FORM' }),
    undo: () => dispatch({ type: 'UNDO' }), redo: () => dispatch({ type: 'REDO' }),
    canUndo: history.past.length > 0, canRedo: history.future.length > 0,
  }}>{children}</FormContext.Provider>;
}
export function useFormBuilder() {
  const context = useContext(FormContext);
  if (!context) throw new Error('Form components must be inside FormProvider');
  return context;
}
