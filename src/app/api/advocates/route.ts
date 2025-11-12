import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function GET() {
  // Uncomment this line to use a database
  // const data = await db.select().from(advocates);

  // CODE CHANGE: to implement improved advocate filtering, it would make sense to move the search to the server side
  // and doing something like below paginate the results based on properites passed in the request from the FE

  // const { searchParams } = new URL(request.url);
  // const query = searchParams.get('q') || '';
  // const page = parseInt(searchParams.get('page') || '1');
  // const limit = parseInt(searchParams.get('limit') || '50');
  // const offset = (page - 1) * limit;

  const data = advocateData;

  return Response.json({ data });
}
