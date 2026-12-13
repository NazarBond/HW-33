import styled from 'styled-components';

export const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background-color: #ffffff;
`;

export const ContactText = styled.p`
  font-size: 15px;

  span {
    font-weight: 500;
    color: #374151;
  }
`;

export const DeleteButton = styled.button`
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
  background-color: #dc2626;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: #b91c1c;
  }
`;
