import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateUser as updateUserAPI } from "../../services/apiAuth";

export function useUpdateUser() {
    const queryClient = useQueryClient();

    const {mutate: updateUser, isPending} = useMutation({
        mutationFn: ({fullName, password, avatar}) => updateUserAPI({fullName, password, avatar}),
        onSuccess: ({user}) => {
            toast.success('User update successfully')
            queryClient.setQueryData(['user'], user)
            // queryClient.invalidateQueries({queryKey: ['user']})
        },
        onError: (err) => toast.error(err.message)
    });

    return {updateUser, isPending}
}