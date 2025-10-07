import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

function useEditCabin() {
   const queryClient = useQueryClient();

  const {mutate: editMutate, isLoading: isEditx} = useMutation({
    mutationFn: ({cabin, id}) => createEditCabin(cabin, id),
    onSuccess: () => {
      toast.success("Cabin edited successfully!");
      queryClient.invalidateQueries({queryKey: ["cabins"]});
    },
    onError: (error) => {
      toast.error(error.message || "Cabin could not be created");
    }
  })

  return {
    editMutate,
    isEditx
  }
}

export default useEditCabin
