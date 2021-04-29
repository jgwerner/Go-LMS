import { useRouter, NextRouter } from 'next/router';

export default function Course(){
  const router: NextRouter = useRouter();
  const { pid } = router.query;

  return (
    <p>Request pid: {pid} </p>
  )
}