import React, { useEffect, useState } from "react";
import axios from "axios";

function CustomerListPage() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/customers")
      .then((res) => {
        setCustomers(res.data.data);
      })
      .catch((err) => {
        console.error("Error fetching customers:", err);
      });
  }, []);

  return (
    <div>
      <h1>Customer List</h1>
      <ul>
        {customers.map((c) => (
          <li key={c.id}>
            {c.first_name} {c.last_name} - {c.phone_number}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CustomerListPage;


