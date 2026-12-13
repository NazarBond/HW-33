import { useDispatch, useSelector } from 'react-redux';
import { deleteContact } from '../../redux/store';
import ContactItem from '../ContactItem/ContactItem';
import { List, EmptyMessage } from './ContactList.styled';

export default function ContactList() {
  const contacts = useSelector(state => state.contacts.items);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const normalizedFilter = filter.trim().toLowerCase();
  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(normalizedFilter)
  );

  const handleDelete = id => {
    dispatch(deleteContact(id));
  };

  if (visibleContacts.length === 0) {
    return <EmptyMessage>No matching contacts found.</EmptyMessage>;
  }

  return (
    <List>
      {visibleContacts.map(({ id, name, number }) => (
        <ContactItem
          key={id}
          id={id}
          name={name}
          number={number}
          onDelete={handleDelete}
        />
      ))}
    </List>
  );
}
