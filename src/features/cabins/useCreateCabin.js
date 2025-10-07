import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin as createEditCabinAPI } from "../../services/apiCabins";
import toast from "react-hot-toast";

function useCreateCabin() {
  const queryClient = useQueryClient();

  const {mutate: createMutate, isLoading: isCreating} = useMutation({
    mutationFn: createEditCabinAPI,
    onSuccess: () => {
      toast.success("Cabin created successfully!");
      queryClient.invalidateQueries({queryKey: ["cabins"]});
    },
    onError: (error) => {
      toast.error(error.message || "Cabin could not be created");
    }
  })

  return {
    createMutate,
    isCreating
  }
}

export default useCreateCabin
