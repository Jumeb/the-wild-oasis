import styled from "styled-components";

import BookingDataBox from "./BookingDataBox";
import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import Tag from "../../ui/Tag";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import useGetBooking from "./useGetBooking";
import Spinner from "../../ui/Spinner";
import { HiArrowUpOnSquare, HiTrash } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { useCheckOut } from "../check-in-out/useCheckout";
import { useDeleteBooking } from "./useDeleteBooking";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Empty from "../../ui/Empty";

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

function BookingDetail() {
  const navigate = useNavigate()
  const {booking, isLoading} = useGetBooking();
  const {deleteBooking, isDeleting} = useDeleteBooking()

  const moveBack = useMoveBack();
  const {checkout, isCheckingOut} = useCheckOut()

  if(isLoading) return <Spinner />
  if(!booking) return <Empty resource='booking' />

  const {status, id} = booking 

  const statusToTagName = {
    unconfirmed: "blue",
    "checked-in": "green",
    "checked-out": "silver",
  };

  return (
    <>
      <Row type="horizontal">
        <HeadingGroup>
          <Heading as="h1">Booking #{id}</Heading>
          <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
        </HeadingGroup>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />
    <Modal>
      <ButtonGroup>
        {status === 'unconfirmed' && <Button onClick={() => navigate(`/checkin/${id}`)}>Check in</Button>}
        {status === 'checked-in' && <Button disabled={isCheckingOut} icon={ <HiArrowUpOnSquare />} onClick={() => checkout(id)}>Check out</Button>}
        <Modal.Open opensWindowName='delete'>
          <Button variant='danger' icon={ <HiTrash />}>Delete Booking</Button>
        </Modal.Open>
        <Button variant="secondary" onClick={moveBack}>
          Back
        </Button>

      </ButtonGroup>
      <Modal.Window name='delete'>
        <ConfirmDelete disabled={isDeleting} resourceName={'booking'} onConfirm={() => deleteBooking(id, {onSettled: () => navigate(-1)})} />
      </Modal.Window>
    </Modal>
    </>
  );
}

export default BookingDetail;
