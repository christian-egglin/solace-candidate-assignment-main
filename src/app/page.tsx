"use client";

import { useEffect, useState } from "react";
import { Advocate } from "@/types/advocates";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    console.log("fetching advocates...");
    const fetchAdvocates = async () => {
      try {
        const response = await fetch("/api/advocates");
        const jsonResponse = await response.json();
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      } catch (error) {
        console.error('ERROR: ', error);
        setAdvocates([]);
        setFilteredAdvocates([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAdvocates();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredAdvocates(advocates);
      return;
    }

    const debounceSearchTimeout = setTimeout(() => {
      console.log("filtering advocates...");

      const isCaseInsensitiveMatch = (property: string) => {
        return property.toLowerCase().includes(searchTerm.toLowerCase());
      }

      const filteredAdvocates = advocates.filter((advocate: Advocate) => {
        return (
          isCaseInsensitiveMatch(advocate.firstName) ||
          isCaseInsensitiveMatch(advocate.lastName) ||
          isCaseInsensitiveMatch(advocate.city) ||
          isCaseInsensitiveMatch(advocate.degree) ||
          advocate.specialties.some((specialty: string) => isCaseInsensitiveMatch(specialty)) ||
          advocate.yearsOfExperience.toString().includes(searchTerm)
        );
      });

      setFilteredAdvocates(filteredAdvocates);
    }, 300);

    return () => clearTimeout(debounceSearchTimeout);
  }, [searchTerm, advocates]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const onClick = () => {
    console.log(advocates);
    setFilteredAdvocates(advocates);
    setSearchTerm("");
  };

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <div>
        <p>Search</p>
        <p>
          Searching for: <span id="search-term">{searchTerm}</span>
        </p>
        <input style={{ border: "1px solid black" }} value={searchTerm} onChange={onChange} />
        <button onClick={onClick}>Reset Search</button>
      </div>
      <br />
      <br />
      <table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>City</th>
            <th>Degree</th>
            <th>Specialties</th>
            <th>Years of Experience</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {filteredAdvocates.map((advocate: Advocate, index: number) => {
            return (
              <tr key={advocate.id}>
                <td>{advocate.firstName}</td>
                <td>{advocate.lastName}</td>
                <td>{advocate.city}</td>
                <td>{advocate.degree}</td>
                <td>
                  {advocate.specialties.map((specialty: string, index: number) => (
                    <div key={index}>{specialty}</div>
                  ))}
                </td>
                <td>{advocate.yearsOfExperience}</td>
                <td>{advocate.phoneNumber}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}
