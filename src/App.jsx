import React from 'react'
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const App = () => {


  const data = [
    {
      "id": "namHNu4q9rsh38efmohLy",
      "fullname": "Dale Corkery",
      "email": "Florida.Lockman@gmail.com",
      "mobile": "+19124037638",
      "gender": "Gender nonconforming",
      "address": "8937 Green Street Suite 688",
      "city": "Phyllisstad",
      "state": "Mississippi",
      "country": "Cyprus",
      "pincode": 86367,
      "createdAt": "2026-08-11T20:51:37.400Z"
    },
    {
      "id": "y8R_Pcyd37BoulBWRtLz5",
      "fullname": "Marlene Schoen",
      "email": "Ada3@hotmail.com",
      "mobile": "+16959390331",
      "gender": "M2F",
      "address": "3956 Scotty Harbors Apt. 990",
      "city": "North Curt",
      "state": "Connecticut",
      "country": "Nauru",
      "pincode": 74312,
      "createdAt": "2025-06-16T17:50:52.766Z"
    },
    {
      "id": "P_DoJaWAp7j_1pfOCgffr",
      "fullname": "Allen Spencer",
      "email": "Margarett.Hessel44@hotmail.com",
      "mobile": "+13679930384",
      "gender": "Pangender",
      "address": "60397 Arnulfo Skyway Apt. 337",
      "city": "Elwinbury",
      "state": "Maryland",
      "country": "Jordan",
      "pincode": 979357,
      "createdAt": "2026-08-31T04:08:09.049Z"
    },
    {
      "id": "xWLFO0unG_kN4qJFRtt5D",
      "fullname": "Ken Mayert",
      "email": "Myrtis_Parker@yahoo.com",
      "mobile": "+17454559670",
      "gender": "Cis man",
      "address": "78526 Hayes Knoll Suite 832",
      "city": "Jonesside",
      "state": "Tennessee",
      "country": "Nauru",
      "pincode": 80870,
      "createdAt": "2025-07-09T08:09:22.816Z"
    },
    {
      "id": "7IxHY-j2_8OwU04lqsGwx",
      "fullname": "Miss Kate Kulas",
      "email": "Gilda_Fritsch12@hotmail.com",
      "mobile": "+19116840699",
      "gender": "Gender variant",
      "address": "7295 Schowalter Stream Apt. 960",
      "city": "East Rickie",
      "state": "Vermont",
      "country": "Luxembourg",
      "pincode": 759146,
      "createdAt": "2026-01-11T09:09:23.339Z"
    },
    {
      "id": "_xuaN-nTLZ2rS2B9C3tZn",
      "fullname": "Howard Jacobs",
      "email": "Deion.Brown25@yahoo.com",
      "mobile": "+13244348948",
      "gender": "Genderqueer",
      "address": "977 W Main Suite 912",
      "city": "Lake Milo",
      "state": "Nevada",
      "country": "Czechia",
      "pincode": 70615,
      "createdAt": "2024-11-07T12:10:48.809Z"
    },
    {
      "id": "GNwSZzCd90P1mTE0rk_Mp",
      "fullname": "Stella Rohan DVM",
      "email": "Concepcion19@hotmail.com",
      "mobile": "+18988413031",
      "gender": "Gender variant",
      "address": "62503 Sim Glen Apt. 157",
      "city": "Marksboro",
      "state": "Michigan",
      "country": "Malaysia",
      "pincode": 899740,
      "createdAt": "2025-01-17T01:35:38.284Z"
    },
    {
      "id": "BHBhkToOXoWimiMJas8tG",
      "fullname": "Ollie Breitenberg",
      "email": "Sid_Swift@yahoo.com",
      "mobile": "+15856280322",
      "gender": "Cisgender",
      "address": "3785 Homenick Hill Apt. 345",
      "city": "Fort Heidiberg",
      "state": "Maryland",
      "country": "Kenya",
      "pincode": 356875,
      "createdAt": "2025-02-10T14:39:40.028Z"
    },
    {
      "id": "VQmqCMarC2lHiQif2dWGP",
      "fullname": "Glen Nolan V",
      "email": "Israel54@gmail.com",
      "mobile": "+18384050355",
      "gender": "Neither",
      "address": "8114 S Union Street Suite 113",
      "city": "Schultzboro",
      "state": "Ohio",
      "country": "Papua New Guinea",
      "pincode": 57889,
      "createdAt": "2026-09-07T23:09:25.653Z"
    },
    {
      "id": "GludcSiTOuM4jhfyQoZ5h",
      "fullname": "Sherri Kuhlman",
      "email": "Annie46@hotmail.com",
      "mobile": "+18052678223",
      "gender": "Two-spirit",
      "address": "5182 Jubilee Close Suite 438",
      "city": "North Hobart",
      "state": "Vermont",
      "country": "Cyprus",
      "pincode": 870286,
      "createdAt": "2025-06-04T12:00:53.132Z"
    },
    {
      "id": "W8NgzisAZPuS7C8k0CdHs",
      "fullname": "Melanie Homenick III",
      "email": "Osbaldo.Hermann-Mayer26@hotmail.com",
      "mobile": "+15869111303",
      "gender": "Trans woman",
      "address": "15834 Hill Street Apt. 111",
      "city": "Somerville",
      "state": "Delaware",
      "country": "Finland",
      "pincode": 49388,
      "createdAt": "2025-06-20T05:35:24.740Z"
    },
    {
      "id": "9J9Vc7AKONDiylReAT8ne",
      "fullname": "Horace Lynch",
      "email": "Terence_Grimes10@yahoo.com",
      "mobile": "+15583824144",
      "gender": "T* man",
      "address": "1619 Cortney Ridge Apt. 223",
      "city": "Casperberg",
      "state": "Michigan",
      "country": "Northern Mariana Islands",
      "pincode": 356093,
      "createdAt": "2026-04-04T04:40:56.158Z"
    },
    {
      "id": "j5SILx-0MECVaFB1WeTbM",
      "fullname": "Francisco Sanford",
      "email": "Angel_Zemlak16@hotmail.com",
      "mobile": "+12635844963",
      "gender": "Gender fluid",
      "address": "2485 Abshire Roads Apt. 293",
      "city": "North Manuelboro",
      "state": "Alaska",
      "country": "Denmark",
      "pincode": 62405,
      "createdAt": "2026-01-25T06:09:19.817Z"
    },
    {
      "id": "JQ8LuY94FzBvPUcAR8lhs",
      "fullname": "Miss Maureen Zieme",
      "email": "Rafaela.Brekke31@yahoo.com",
      "mobile": "+17544556313",
      "gender": "Female to male trans man",
      "address": "86351 Johnston Locks Apt. 184",
      "city": "Olliechester",
      "state": "Vermont",
      "country": "New Caledonia",
      "pincode": 68606,
      "createdAt": "2025-04-03T05:03:19.152Z"
    },
    {
      "id": "cYSuEILciI_o1F9pxMSiT",
      "fullname": "Virgil Hayes",
      "email": "Isidro_Braun@hotmail.com",
      "mobile": "+17825965898",
      "gender": "Intersex woman",
      "address": "829 Lodge Lane Apt. 372",
      "city": "Judahland",
      "state": "Hawaii",
      "country": "Cook Islands",
      "pincode": 768416,
      "createdAt": "2026-06-24T23:59:30.956Z"
    },
    {
      "id": "znUu9OsLzu_VbuYdyhkjY",
      "fullname": "Dr. Minnie Brekke",
      "email": "Breanne_Boyer@yahoo.com",
      "mobile": "+19757550111",
      "gender": "Androgyne",
      "address": "5230 Sporer Drive Suite 965",
      "city": "Mansfield",
      "state": "Ohio",
      "country": "Japan",
      "pincode": 88227,
      "createdAt": "2024-10-07T12:12:54.994Z"
    },
    {
      "id": "I-e_ydKmFu4VOAmDZI_B9",
      "fullname": "Guy Stracke",
      "email": "Ken_Nikolaus@gmail.com",
      "mobile": "+13519941483",
      "gender": "T* man",
      "address": "9355 Zboncak Junction Suite 716",
      "city": "Fort Nathanaelstead",
      "state": "Indiana",
      "country": "Dominica",
      "pincode": 728171,
      "createdAt": "2025-02-03T16:56:02.374Z"
    },
    {
      "id": "Ehn9pQHTpFLLqrsM8E7SO",
      "fullname": "Jimmy Emmerich",
      "email": "Norbert35@yahoo.com",
      "mobile": "+13866242996",
      "gender": "Transgender female",
      "address": "37148 W Market Street Apt. 941",
      "city": "Greenchester",
      "state": "New Mexico",
      "country": "Georgia",
      "pincode": 8966,
      "createdAt": "2026-09-14T14:09:20.148Z"
    },
    {
      "id": "jOfoZ-cmS_VdrEo2rao_W",
      "fullname": "Greg Borer II",
      "email": "Soledad.Bauch@gmail.com",
      "mobile": "+17894481245",
      "gender": "Cis man",
      "address": "46354 Parker Unions Apt. 831",
      "city": "Hintzfort",
      "state": "Delaware",
      "country": "Estonia",
      "pincode": 115084,
      "createdAt": "2025-09-05T23:36:53.439Z"
    },
    {
      "id": "MoDJBRZwwtBwsieLNf7nl",
      "fullname": "Ida Ernser",
      "email": "Aurelie.Hessel21@yahoo.com",
      "mobile": "+14662508828",
      "gender": "Transsexual woman",
      "address": "80012 Stehr Roads Suite 619",
      "city": "Windlerfurt",
      "state": "Iowa",
      "country": "Russian Federation",
      "pincode": 558375,
      "createdAt": "2026-01-07T07:19:25.131Z"
    }
  ]

  const columns = [
    { header: 'ID', dataKey: 'id' },
    { header: 'Fullname', dataKey: 'fullname' },
    { header: 'Email', dataKey: 'email' },
    { header: 'Mobile', dataKey: 'mobile' },
    { header: 'Gender', dataKey: 'gender' },
    { header: 'Address', dataKey: 'address' },
    { header: 'City', dataKey: 'city' },
    { header: 'State', dataKey: 'state' },
    { header: 'Country', dataKey: 'country' },
    { header: 'Pincode', dataKey: 'pincode' },
  ]

const exports=()=>{
  const Pdf = new jsPDF('l', 'mm', 'a4')
  autoTable(Pdf,{
    columns,
    body:data,
    theme:'grid',
    styles: {
      fontSize: 7,
      cellPadding: 2,
      overflow: 'linebreak',
    },
  })

  Pdf.save('ducument.pdf')

}

  return (
    <>
      <div className="bg-gray-400 min-h-screen py-12">
        <div className="w-full md:w-11/12 lg:w-10/12 xl:w-9/12 bg-white p-4 rounded-lg mx-auto py-4">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <h1 className="text-2xl font-bold">Export to PDF</h1>
            <button onClick={exports} className="bg-blue-500 hover:bg-blue-600 hover:scale-105 transition-transform duration-300 text-white px-6 py-1 rounded">
              Export PDF
            </button>
          </div>

          {/* 👇 No overflow, small text, all content visible */}
          <div className="mt-6">
            <table className="w-full table-fixed border border-red-700 border-collapse text-xs">
              <thead className="bg-red-600 text-center capitalize text-white">
                <tr>
                  <th className="px-2 py-3 border border-red-700 break-words">id</th>
                  <th className="px-2 py-3 border border-red-700 break-words">fullname</th>
                  <th className="px-2 py-3 border border-red-700 break-words">email</th>
                  <th className="px-2 py-3 border border-red-700 break-words">mobile</th>
                  <th className="px-2 py-3 border border-red-700 break-words">gender</th>
                  <th className="px-2 py-3 border border-red-700 break-words">address</th>
                  <th className="px-2 py-3 border border-red-700 break-words">city</th>
                  <th className="px-2 py-3 border border-red-700 break-words">state</th>
                  <th className="px-2 py-3 border border-red-700 break-words">country</th>
                  <th className="px-2 py-3 border border-red-700 break-words">pincode</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-200 transition-colors duration-300 text-center"
                  >
                    <td className="px-2 py-2 border border-red-300 break-words">{item.id}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.fullname}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.email}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.mobile}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.gender}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.address}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.city}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.state}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.country}</td>
                    <td className="px-2 py-2 border border-red-300 break-words">{item.pincode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );



}

export default App
