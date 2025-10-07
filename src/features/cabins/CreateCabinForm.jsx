import { useForm } from "react-hook-form";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";

import FormRow from "../../ui/FormRow";
import useCreateCabin from "./useCreateCabin";
import useEditCabin from "./useEditCabin";

function CreateCabinForm({cabinToEdit = {}, onCloseModal}) {
  const {id: cabinId, ...editValues} = cabinToEdit;
  const isEditing = Boolean(cabinId);
  const {register, handleSubmit, reset, getValues, formState} = useForm({
    defaultValues: isEditing ? editValues : {}  
  })
  const {errors} = formState;
  const {createMutate, isCreating} = useCreateCabin()
  const {editMutate, isEditx} = useEditCabin()
  const isWorking = isCreating || isEditx;

  function onSubmit(data) {
    const image = typeof data?.image === "string" ? data?.image : data?.image?.[0];
    if(isEditing) editMutate({cabin: {...data, image: image}, id: cabinId}, {
      onSuccess: () => {
        reset()
        onCloseModal?.() 
      }
    })
    else createMutate({...data, image: image}, {
            onSuccess: () => {
              reset()
              onCloseModal?.()
            }
          });
  }

  function onError(errors) {
    // console.log(errors)
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)} type={onCloseModal ? 'modal' : 'regular'}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          disabled={isWorking}
          type="text"
          id="name"
          {...register("name", {
            required: "This field is required"
          })} />
      </FormRow>

      <FormRow label="Maximum Capacity" error={errors?.maxCapacity?.message}>
        <Input disabled={isWorking} type="number" id="maxCapacity" {...register("maxCapacity", {required: "This field is required", min: {value: 1, message: "Capacity should at least be 1"}})} />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input disabled={isWorking} type="number" id="regularPrice" {...register("regularPrice", {required: "This field is required", min: {value: 1, message: "Capacity should at least be 1"}})} />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input disabled={isWorking} type="number" id="discount" defaultValue={0} {...register("discount", {required: "This field is required", validate: (value) => value <= getValues().regularPrice || 'Discount should be less than regular price'})} />
      </FormRow>

      <FormRow label="Description for website" error={errors?.description?.message}>
        <Textarea disabled={isWorking} id="description" defaultValue="" {...register("description", {required: "This field is required", min: {value: 1, message: "Description should be at least 1 character long"}})} />
      </FormRow>

      <FormRow label="Image" error={errors?.image?.message}>
        <FileInput disabled={isWorking} id="image" accept="image/*"
          {...register("image", {
            required: !isEditing ? "This field is required" : false
          })} />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variant="secondary" type="reset" onClick={() => onCloseModal?.()}>
          Cancel
        </Button>
        <Button disabled={isWorking}>{isEditing ? "Update cabin" : "Add cabin"}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
