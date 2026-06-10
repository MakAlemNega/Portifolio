import { Outlet } from "react-router";

import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";
function Contacts() {
  return (
    <div>
      <>
        <ContactInfo />
        <ContactForm />
      </>
      <Outlet />
    </div>
  );
}

export default Contacts;
