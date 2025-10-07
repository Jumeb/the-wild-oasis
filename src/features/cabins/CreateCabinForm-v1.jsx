import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";

import { createCabin } from "../../services/apiCabins";
import FormRow from "../../ui/FormRow";

function CreateCabinForm() {
  const {register, handleSubmit, reset, getValues, formState} = useForm()
  const {errors} = formState;
  const queryClient = useQueryClient();
  const {mutate, isLoading: isCreating} = useMutation({
    mutationFn: createCabin,
    onSuccess: () => {
      toast.success("Cabin created successfully!");
      queryClient.invalidateQueries({queryKey: ["cabins"]});
      reset();
    },
    onError: (error) => {
      toast.error(error.message || "Cabin could not be created");
    }
  })

  function onSubmit(data) {
    mutate({...data, image: data.image[0]});
  }

  function onError(errors) {
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          disabled={isCreating}
          type="text"
          id="name"
          {...register("name", {
            required: "This field is required"
          })} />
      </FormRow>

      <FormRow label="Maximum Capacity" error={errors?.maxCapacity?.message}>
        <Input disabled={isCreating} type="number" id="maxCapacity" {...register("maxCapacity", {required: "This field is required", min: {value: 1, message: "Capacity should at least be 1"}})} />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input disabled={isCreating} type="number" id="regularPrice" {...register("regularPrice", {required: "This field is required", min: {value: 1, message: "Capacity should at least be 1"}})} />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input disabled={isCreating} type="number" id="discount" defaultValue={0} {...register("discount", {required: "This field is required", validate: (value) => value <= getValues().regularPrice || 'Discount should be less than regular price'})} />
      </FormRow>

      <FormRow label="Description for website" error={errors?.description?.message}>
        <Textarea disabled={isCreating} id="description" defaultValue="" {...register("description", {required: "This field is required", min: {value: 1, message: "Description should be at least 1 character long"}})} />
      </FormRow>

      <FormRow label="Image" error={errors?.image?.message}>
        <FileInput disabled={isCreating} id="image" accept="image/*"
          {...register("image", {
            required: "This field is required"
          })} />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variant="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isCreating}>Add cabin</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
