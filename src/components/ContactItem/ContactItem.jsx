import PropTypes from 'prop-types';
import { Item, ContactText, DeleteButton } from './ContactItem.styled';

export default function ContactItem({ id, name, number, onDelete }) {
  return (
    <Item>
      <ContactText>
        {name}: <span>{number}</span>
      </ContactText>
      <DeleteButton type="button" onClick={() => onDelete(id)}>
        Delete
      </DeleteButton>
    </Item>
  );
}

ContactItem.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  number: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
};
