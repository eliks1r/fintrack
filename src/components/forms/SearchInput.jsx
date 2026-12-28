import { forwardRef } from 'react';
import Input from '../common/Input.jsx';
const SearchInput = forwardRef(function SearchInput(props, ref) {
  return <Input {...props} type="search" ref={ref} />;
});
export default SearchInput;
