import Button from "../../ui/Button";
import SpinnerMini from "../../ui/SpinnerMini";
import { useCheckOut } from "./useCheckout";

function CheckoutButton({ bookingId }) {
  const {checkout, isCheckingOut} = useCheckOut()
  return (
    <Button variant="primary" size="small" onClick={() => checkout(bookingId)} disabled={isCheckingOut}>
      {!isCheckingOut ? "Check out" : <SpinnerMini />}
    </Button>
  );
}

export default CheckoutButton;
