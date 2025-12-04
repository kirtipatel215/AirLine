import React, { useEffect } from 'react';
import { User, Passenger, BookingFormData, AircraftType } from '../types';
import { Users, Briefcase, FileText, HeartPulse, Building, Info, Plus, Trash2 } from 'lucide-react';

interface BookingFormProps {
  passengerCount: number;
  currentUser: User | null;
  aircraftType: AircraftType;
  data: BookingFormData;
  onChange: (data: BookingFormData) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ passengerCount, currentUser, aircraftType, data, onChange }) => {
  
  // Initialize passengers if empty
  useEffect(() => {
    if (data.passengers.length === 0) {
      const initialPassengers: Passenger[] = Array(passengerCount).fill(null).map((_, index) => ({
        name: index === 0 && currentUser ? currentUser.name : '',
        age: '',
        gender: '',
        passportNumber: ''
      }));
      onChange({ ...data, passengers: initialPassengers });
    } else if (data.passengers.length !== passengerCount) {
        // Adjust array size if passenger count changed in search but form data persisted
        const currentPassengers = [...data.passengers];
        if (currentPassengers.length < passengerCount) {
            const needed = passengerCount - currentPassengers.length;
            for(let i=0; i<needed; i++) {
                currentPassengers.push({ name: '', age: '', gender: '', passportNumber: '' });
            }
        } else {
            currentPassengers.splice(passengerCount);
        }
        onChange({ ...data, passengers: currentPassengers });
    }
  }, [passengerCount, currentUser]);

  const handlePassengerChange = (index: number, field: keyof Passenger, value: any) => {
    const updatedPassengers = [...data.passengers];
    updatedPassengers[index] = { ...updatedPassengers[index], [field]: value };
    onChange({ ...data, passengers: updatedPassengers });
  };

  const handleFieldChange = (field: keyof BookingFormData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      
      {/* Passenger Details Section */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4 border-b pb-2">
            <Users className="w-5 h-5 text-gold-500" />
            <h3 className="font-bold text-lg text-navy-900">Passenger Manifest</h3>
        </div>
        <div className="space-y-4">
            {data.passengers.map((p, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="text-sm font-bold text-gray-500 mb-3 uppercase">Passenger {index + 1} {index === 0 && '(Lead)'}</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                placeholder="As per ID proof"
                                className="w-full border border-gray-300 bg-white rounded p-2 text-sm focus:ring-1 focus:ring-gold-400 outline-none text-navy-900"
                                value={p.name}
                                onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Age</label>
                                <input 
                                    type="number" 
                                    placeholder="Age"
                                    className="w-full border border-gray-300 bg-white rounded p-2 text-sm focus:ring-1 focus:ring-gold-400 outline-none text-navy-900"
                                    value={p.age}
                                    onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value) || '')}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Gender</label>
                                <select 
                                    className="w-full border border-gray-300 bg-white rounded p-2 text-sm focus:ring-1 focus:ring-gold-400 outline-none text-navy-900"
                                    value={p.gender}
                                    onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                                >
                                    <option value="">Select</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Baggage & FBO Section */}
      <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b pb-2">
                <Briefcase className="w-5 h-5 text-gold-500" />
                <h3 className="font-bold text-lg text-navy-900">Baggage Details</h3>
            </div>
            <p className="text-xs text-gray-500 mb-2">Approx. weight & dimensions. Standard allowance varies by aircraft.</p>
            <textarea 
                placeholder="E.g., 2 Large Suitcases, 1 Golf Kit (approx 40kg total)"
                className="w-full h-24 border border-gray-300 bg-white rounded p-3 text-sm focus:ring-1 focus:ring-gold-400 outline-none resize-none text-navy-900"
                value={data.baggageDescription}
                onChange={(e) => handleFieldChange('baggageDescription', e.target.value)}
            />
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b pb-2">
                <Building className="w-5 h-5 text-gold-500" />
                <h3 className="font-bold text-lg text-navy-900">Preferred FBO</h3>
            </div>
             <p className="text-xs text-gray-500 mb-2">Select a specific terminal or General Aviation terminal.</p>
             <input 
                type="text" 
                placeholder="E.g., GA Terminal, Kalina (Mumbai)"
                className="w-full border border-gray-300 bg-white rounded p-3 text-sm focus:ring-1 focus:ring-gold-400 outline-none mb-4 text-navy-900"
                value={data.fboTerminal}
                onChange={(e) => handleFieldChange('fboTerminal', e.target.value)}
            />
            <div className="bg-gold-50 p-2 rounded flex items-start gap-2">
                <Info className="w-4 h-4 text-gold-600 mt-0.5" />
                <p className="text-xs text-gold-800">For "Air Ambulance", ground ambulance access will be arranged at the terminal.</p>
            </div>
          </div>
      </div>

      {/* Special Requests & Medical */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
         <div className="flex items-center gap-2 mb-4 border-b pb-2">
            <FileText className="w-5 h-5 text-gold-500" />
            <h3 className="font-bold text-lg text-navy-900">Additional Requirements</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
             <div>
                <label className="block text-sm font-medium text-navy-900 mb-2">Special Requests</label>
                <textarea 
                    placeholder="Catering preferences, wheelchair access, onboard Wi-Fi, flower arrangements..."
                    className="w-full h-24 border border-gray-300 bg-white rounded p-3 text-sm focus:ring-1 focus:ring-gold-400 outline-none resize-none text-navy-900"
                    value={data.specialRequests}
                    onChange={(e) => handleFieldChange('specialRequests', e.target.value)}
                />
             </div>

             <div>
                <label className={`block text-sm font-medium mb-2 flex items-center gap-2 ${aircraftType === AircraftType.AIR_AMBULANCE ? 'text-red-600 font-bold' : 'text-navy-900'}`}>
                    {aircraftType === AircraftType.AIR_AMBULANCE && <HeartPulse className="w-4 h-4" />}
                    Medical Requirements
                    {aircraftType !== AircraftType.AIR_AMBULANCE && <span className="text-gray-400 font-normal text-xs ml-1">(Optional)</span>}
                </label>
                <textarea 
                    placeholder={aircraftType === AircraftType.AIR_AMBULANCE 
                        ? "Patient condition, required medical equipment (Oxygen, Ventilator), doctor on board..." 
                        : "Any allergies or medical conditions the crew should be aware of."}
                    className={`w-full h-24 border rounded p-3 text-sm focus:ring-1 outline-none resize-none text-navy-900 ${aircraftType === AircraftType.AIR_AMBULANCE ? 'border-red-200 focus:ring-red-400 bg-red-50' : 'border-gray-300 bg-white focus:ring-gold-400'}`}
                    value={data.medicalRequirements}
                    onChange={(e) => handleFieldChange('medicalRequirements', e.target.value)}
                />
             </div>
        </div>
      </div>

    </div>
  );
};

export default BookingForm;