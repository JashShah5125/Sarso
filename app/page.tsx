"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Heart, Stethoscope, Truck, MapPin, Clock } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export default function Dashboard() {
  const [showAmbulanceTypes, setShowAmbulanceTypes] = useState(false)

  const handleBookAmbulance = () => {
    setShowAmbulanceTypes(true)
  }

  const handleSelectAmbulance = (type: string) => {
    console.log(`Selected ambulance type: ${type}`)
  }

  const handleEmergencyCall = () => {
    if (confirm("Do you want to call 108 for emergency ambulance service?")) {
      window.location.href = "tel:108"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-red-100 px-4 py-6 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-3 rounded-xl shadow-lg">
              <Heart className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                SARSO
              </h1>
              <p className="text-gray-600 font-medium">Emergency Ambulance Services</p>
            </div>
          </div>
          <button
            onClick={handleEmergencyCall}
            className="flex items-center gap-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer"
          >
            <Phone className="h-6 w-6" />
            <span className="font-bold text-xl">108</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-48 md:h-64 bg-gradient-to-r from-red-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <Image
          src="/modern-ambulance-city.png"
          alt="Emergency ambulance"
          fill
          className="object-cover mix-blend-overlay"
        />
        <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16 text-center text-white">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">24/7 Emergency Medical Services</h2>
          <p className="text-lg md:text-xl opacity-90">
            Fast, reliable, and professional ambulance services when you need them most
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Booking Section */}
        <section className="mb-8 md:mb-12">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Book Emergency Transport</h2>
            <p className="text-gray-600">Choose your ambulance service and get immediate assistance</p>
          </div>

          {!showAmbulanceTypes ? (
            <div className="text-center bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8 max-w-md mx-auto">
                <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-lg">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <p className="font-semibold text-gray-800">Your Location</p>
                    <p className="text-sm text-gray-600">Auto-detected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-green-50 p-4 rounded-lg">
                  <Clock className="h-5 w-5 text-green-600" />
                  <div className="text-left">
                    <p className="font-semibold text-gray-800">Available 24/7</p>
                    <p className="text-sm text-gray-600">Immediate response</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleBookAmbulance}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-2xl px-16 py-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
                size="lg"
              >
                BOOK NOW
              </Button>
              <p className="text-gray-500 mt-4 text-lg">Emergency ambulance booking</p>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
                {/* Basic Ambulance */}
                <Card
                  className="hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105 bg-white border-2 border-gray-100 hover:border-blue-200"
                  onClick={() => handleSelectAmbulance("Basic")}
                >
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image src="/basic-white-ambulance.png" alt="Basic Ambulance" fill className="object-cover" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="h-6 w-6 text-blue-600" />
                      <CardTitle className="text-xl text-gray-800">Basic Ambulance</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600">
                      Standard medical transport with basic life support equipment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        First Aid
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        Oxygen
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        Stretcher
                      </Badge>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 rounded-lg">
                      Select Basic
                    </Button>
                  </CardContent>
                </Card>

                {/* Advanced Ambulance */}
                <Card
                  className="hover:shadow-2xl transition-all border-2 border-orange-200 cursor-pointer transform hover:scale-105 bg-white"
                  onClick={() => handleSelectAmbulance("Advanced")}
                >
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image src="/advanced-ambulance.png" alt="Advanced Ambulance" fill className="object-cover" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Stethoscope className="h-6 w-6 text-orange-600" />
                      <CardTitle className="text-xl text-gray-800">Advanced Ambulance</CardTitle>
                    </div>
                    <CardDescription className="text-gray-600">
                      Enhanced medical transport with advanced life support capabilities
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        Paramedic
                      </Badge>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        Defibrillator
                      </Badge>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        IV Fluids
                      </Badge>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        Medications
                      </Badge>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 rounded-lg">
                      Select Advanced
                    </Button>
                  </CardContent>
                </Card>

                {/* ICU Ambulance */}
                <Card
                  className="hover:shadow-2xl transition-all border-2 border-red-200 cursor-pointer transform hover:scale-105 bg-white"
                  onClick={() => handleSelectAmbulance("ICU")}
                >
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image src="/icu-ambulance.png" alt="ICU Ambulance" fill className="object-cover" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-6 w-6 text-red-600" />
                      <CardTitle className="text-xl text-gray-800">ICU Ambulance</CardTitle>
                      <Badge className="bg-red-500 text-white">Priority</Badge>
                    </div>
                    <CardDescription className="text-gray-600">
                      Critical care transport with intensive care unit equipment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        ICU Doctor
                      </Badge>
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Ventilator
                      </Badge>
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Cardiac Monitor
                      </Badge>
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Blood Bank
                      </Badge>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 rounded-lg">
                      Select ICU
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={() => setShowAmbulanceTypes(false)}
                  className="px-8 py-3 border-2 border-gray-300 hover:border-gray-400 font-semibold rounded-lg"
                >
                  ← Back to Booking
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white px-4 py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="h-6 w-6 text-red-400" />
            <p className="text-xl font-semibold">SARSO Emergency Services</p>
          </div>
          <p className="text-gray-300 mb-4">Saving Lives, One Call at a Time</p>
          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              24/7 Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
