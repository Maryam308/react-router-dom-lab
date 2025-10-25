import { useParams } from "react-router";
const MailboxDetails = (props) => {
  const { mailboxId } = useParams();

  const singleMailbox = props.mailbox.find(
    (mail) => mail._id === Number(mailboxId)
  );
  console.log("Mailbox Object:", singleMailbox);

  return (
    <>
      <h2>{singleMailbox.mailbox}</h2>
      <dl>
        <dt>Box Holder:</dt>
        <dd>{singleMailbox.boxHolder}</dd>
        <dt>Box Size:</dt>
        <dd>{singleMailbox.boxSize}</dd>
      </dl>
    </>
  );
};

export default MailboxDetails;
