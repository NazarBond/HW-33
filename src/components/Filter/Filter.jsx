import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { nanoid } from 'nanoid';
import { setFilter } from '../../redux/store';
import { Wrapper, Label, Input } from './Filter.styled';

export default function Filter() {
  const [filterInputId] = useState(() => nanoid());
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const handleChange = event => {
    dispatch(setFilter(event.target.value));
  };

  return (
    <Wrapper>
      <Label htmlFor={filterInputId}>Find contacts by name</Label>
      <Input
        id={filterInputId}
        type="text"
        value={filter}
        onChange={handleChange}
        placeholder="Enter name..."
      />
    </Wrapper>
  );
}
