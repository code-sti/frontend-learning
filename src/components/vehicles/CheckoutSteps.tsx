import { Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import StepSection from "@/components/vehicles/StepSection";
import { useOrderStore } from "@/store/orderStore";
import { useParams } from "next/navigation";

export default function CheckoutSteps() {
  const params = useParams();
  const vehicleId = Array.isArray(params.id)
    ? parseInt(params.id[0])
    : parseInt(params.id || "");

  const { payment, delivery, setOrder } = useOrderStore();
  const handlePaymentChange = (val: string) => {
    setOrder({ vehicleId, payment: val });
  };

  const handleDeliveryChange = (val: string) => {
    setOrder({ vehicleId, delivery: val });
  };

  return (
    <div className="space-y-10">
      {/* Step 1: Payment */}
      <StepSection
        step={1}
        title="Payment"
        description="Don't worry — if you haven't fully decided yet, you can still change your mind when your dealer calls to confirm."
        options={[
          {
            title: "Cash",
            description: "Pay all at once and own your Nissan from day one.",
            value: "cash",
          },
          {
            title: "Decide Later",
            description:
              "Choose this if you want to decide later with your dealer.",
            value: "later",
          },
        ]}
        selected={payment}
        onSelect={handlePaymentChange}
      />

      {/* Step 2: Delivery */}
      <StepSection
        step={2}
        title="Select Delivery"
        description="Choose from one of our Free Delivery Options"
        options={[
          {
            title: "At Your Doorstep",
            description: "Get it delivered to your location.",
            value: "doorstep",
          },
          {
            title: "Pickup",
            description: "Choose from one of the showrooms.",
            value: "pickup",
          },
        ]}
        selected={delivery}
        onSelect={handleDeliveryChange}
      />

      {/* Summary */}
      <Card className="p-4 shadow-none text-base border transition rounded-sm tracking-wider gap-2">
        <div className="flex justify-between">
          <p className="font-medium">Estimated delivery</p>
          <p className="flex items-center gap-1">
            TBC Days
            <Info className="h-5 w-5 font-bold cursor-help" />
          </p>
        </div>
        <div className="flex justify-between">
          <p className="font-medium">Delivery option</p>
          <p className="flex items-center gap-1 capitalize">
            {delivery ? delivery : "Not selected"}
          </p>
        </div>
      </Card>
    </div>
  );
}
