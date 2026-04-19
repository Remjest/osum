// Нужно дописать по аналогии с остальными

// Request body

// multipart/form-data
// uploadFile
// string | (string | string)($binary)
// id *
// integer
// name
// string | (string | null)
// organizer
// string | (string | null)
// location
// string | (string | null)
// dateStart
// string | (string | null)
// timeStart
// string | (string | null)
// timeEnd
// string | (string | null)


// Responses
// Code	Description	Links
// 200	    Successful Response

// Media type
// application / json

// Example Value
// "string"

// 422     Validation Error

// Media type
// application / json

// Example Value
// {
//   "detail": [
//     {
//       "loc": [
//         "string",
//         0
//       ],
//       "msg": "string",
//       "type": "string"
//     }
//   ]
// }