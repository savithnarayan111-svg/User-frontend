import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51TTFkVL5BlsNRXsTdqeZKnHad1ucCfOjWYKShaK6LN1bjASiA877Wkd4tJnQrtHkUDnEe4RqUTvRzGdYCrOCLYKa007Gtqgn5d"
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Elements stripe={stripePromise}>
      <App />
    </Elements>
  </StrictMode>
);