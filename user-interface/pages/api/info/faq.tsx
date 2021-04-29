import { NextApiRequest, NextApiResponse } from 'next';

export default (req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json({
    question: "Do you like programming ?",
    answer:"It's not my cup of tea"
    })
}