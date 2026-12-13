import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
`;

export const Input = styled.input`
  padding: 8px 12px;
  font-size: 15px;
  border: 1px solid #9ca3af;
  border-radius: 6px;
  background-color: #ffffff;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;
