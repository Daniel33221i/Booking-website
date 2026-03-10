import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function HotelBookingSite() {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [hotels, setHotels] = useState([]);

  const searchHotels = async () => {
    try {
      const res = await fetch("https://api.liteapi.travel/v3/hotels/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": "YOUR_LITEAPI_KEY"
        },
        body: JSON.stringify({
          location,
          checkIn,
          checkOut
        })
      });

      const data = await res.json();
      setHotels(data.hotels || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Hotel Booking</h1>

        <Card className="mb-8">
          <CardContent className="p-6 grid md:grid-cols-4 gap-4">
            <Input
              placeholder="Where are you going?"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <Input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />

            <Input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />

            <Button onClick={searchHotels}>Search</Button>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <Card key={hotel.id}>
              <CardContent className="p-4">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="rounded-xl mb-3"
                />
                <h2 className="text-xl font-semibold">{hotel.name}</h2>
                <p className="text-sm text-gray-500">{hotel.address}</p>
                <p className="font-bold mt-2">£{hotel.price}/night</p>
                <Button className="mt-3 w-full">Book Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
