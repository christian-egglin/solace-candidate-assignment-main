With more time I probably would split more things in to shared components and separate some of the styling out from one file

For the point of improved performance when it comes to larger datasets, there are a few ways that could be handled:
- Moving the data searching/filtering to the backend and using pagination
    - Which I blueprinted in the /advocates/route.ts file
- FE would also be updated to use pagination and server-side searching and should show page numbers etc.
- Adding caching (e.g. Redis)
- Adding database indexing which I started to add to the schema
