import { useState } from "react";
import MailboxList from "./components/MailboxList/MailboxList";
import NavBar from "./components/NavBar/NavBar";
import { Route, Routes } from "react-router";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import MailboxForm from "./components/MailboxForm/MailboxForm";

const initialState = [
  { _id: 1, mailbox: "Mailbox 1", boxholder: "Alex", boxSize: "Small" },
  { _id: 1, mailbox: "Mailbox 2", boxholder: "Alex", boxSize: "Small" },
  { _id: 1, mailbox: "Mailbox 3", boxholder: "Alex", boxSize: "Small" },
];

const App = () => {
  const [mailbox, setMailbox] = useState(initialState);
  const addMailbox = (newMailboxData) => {
    newMailboxData._id = newMailboxData.length + 1;
    setMailbox([...mailbox, newMailboxData]);
  };
  return (
    <>
      <h1>Mailbox!</h1>
      <NavBar />

      <Routes>
        <Route path="/" element={<h2>Home Page</h2>} />
        <Route path="/mailbox" element={<MailboxList mailbox={mailbox} />} />
        <Route
          path="/mailbox/new"
          element={<MailboxForm addMailbox={addMailbox} />}
        />
        <Route
          path="/mailbox/:mailboxId"
          element={<MailboxDetails mailbox={mailbox} />}
        />
        <Route path="*" element={<h2>Whoops, nothing here!</h2>} />
      </Routes>
    </>
  );
};

export default App;
