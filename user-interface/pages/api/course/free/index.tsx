import { NextApiRequest, NextApiResponse } from 'next'

export default (req: NextApiRequest, res: NextApiResponse) => {
  res.status(200).json(
    {
      _id: "12345",
      name: "Free demo course",
      description: "Lorem ipsum bla bla bla"
    }
  )
}