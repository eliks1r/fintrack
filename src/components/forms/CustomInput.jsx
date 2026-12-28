import { forwardRef, useImperativeHandle, useRef } from 'react';
import Input from '../common/Input.jsx';
const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => { if (inputRef.current) inputRef.current.value = ''; },
    getValue: () => inputRef.current?.value ?? '',
  }), []);
  return <Input {...props} ref={inputRef} />;
});
export default CustomInput;
