import React from "react";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { deleteContact, updateContact } from "../../redux/store";

export const ContactList = () => {
  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts.items);
  const filter = useSelector((state) => state.contacts.filter);

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()),
  );

  const handleEdit = (id, currentName, currentNumber, currentEmail) => {
    const newName = prompt("Введіть нове ім'я:", currentName);
    if (!newName) return;

    const newNumber = prompt("Введіть новий номер телефону:", currentNumber);
    if (!newNumber) return;

    const newEmail = prompt(
      "Введіть нову електронну пошту:",
      currentEmail || "",
    );
    if (!newEmail) return;

    dispatch(
      updateContact({ id, name: newName, number: newNumber, email: newEmail }),
    );
  };

  return (
    <ul>
      {filtered.map(({ id, name, number, email }) => (
        <li key={id} style={{ marginBottom: "15px" }}>
          <span style={{ display: "inline-block", verticalAlign: "middle" }}>
            <strong>{name}</strong>: {number}
            {email && (
              <span
                style={{
                  display: "block",
                  fontSize: "14px",
                  color: "#007bff",
                  marginTop: "4px",
                }}
              >
                <a
                  href={`mailto:${email}`}
                  style={{ color: "inherit", textDecoration: "underline" }}
                >
                  Надіслати листа ({email})
                </a>
              </span>
            )}
          </span>

          <div
            style={{
              display: "inline-block",
              marginLeft: "15px",
              verticalAlign: "middle",
            }}
          >
            <button
              type="button"
              onClick={() => handleEdit(id, name, number, email)}
              style={{ marginRight: "5px" }}
            >
              Редагувати
            </button>

            <button
              className="del"
              type="button"
              onClick={() => dispatch(deleteContact(id))}
            >
              Видалити
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      number: PropTypes.string.isRequired,
      email: PropTypes.string,
    }),
  ),
};
