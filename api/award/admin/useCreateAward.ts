import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateAward } from '@/interface/Award';
import awardQueryKey from '../awardQueryKey';
import axios from 'axios';

const createAward = async (award: CreateAward) => {
 
  const { data } = await axios.post<CreateAward>(`/admin/awards`, award, {});
  return data;
};

const useCreateAward = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAward,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: awardQueryKey.all });
    },
  });
};

export default useCreateAward;
