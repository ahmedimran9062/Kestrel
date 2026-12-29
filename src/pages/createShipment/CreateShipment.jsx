import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/ui/card/Card";
import FormField from "../../components/ui/formField/FormField";
import FormSection from "../../components/ui/formSection/FormSection";
import DeliveryOptions from "../../components/shipments/deliveryOptions/DeliveryOptions";
import PriceSummary from "../../components/shipments/priceSummary/PriceSummary";
import { useAuth } from "../../context/authContext/AuthContext";
import { useShipments } from "../../context/shipmentContext/ShipmentContext";
import calculatePrice from "../../utils/priceCalculator";
import { cities, categories, deliveryTypes } from "../../data/options";
import estimatedDelivery from "../../utils/estimatedDelivery";
import styles from "./CreateShipment.module.css";
export default function CreateShipment() {
  const { user } = useAuth();
  const { addShipment } = useShipments();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    senderName: user?.name || "",
    senderPhone: "",
    senderCity: "",
    senderAddress: "",
    receiverName: "",
    receiverPhone: "",
    receiverCity: "",
    receiverAddress: "",
    weight: "",
    category: categories[0],
    service: "Standard",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    if (!isBooked) return;
    const timer = setTimeout(() => navigate("/dashboard"), 1000);
    return () => clearTimeout(timer);
  }, [isBooked, navigate]);
  const price = calculatePrice(values.weight, values.service.toLowerCase());
  const priceLines = [
    { label: `${values.service} base price`, amount: price.base },
    {
      label: `${values.weight || 0} kg × ${price.perKg}`,
      amount: price.weightCost,
    },
  ];

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
    setFieldErrors({ ...fieldErrors, [event.target.name]: "" });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errors = {};
    if (!values.senderName.trim())
      errors.senderName = "Sender name is required";
    if (!values.senderPhone.trim())
      errors.senderPhone = "Sender phone is required";
    if (!values.senderAddress.trim())
      errors.senderAddress = "Pickup address is required";
    if (!values.receiverName.trim())
      errors.receiverName = "Receiver name is required";
    if (!values.receiverPhone.trim())
      errors.receiverPhone = "Receiver phone is required";
    if (!values.receiverAddress.trim())
      errors.receiverAddress = "Delivery address is required";
    if (!(Number(values.weight) > 0))
      errors.weight = "Enter a weight greater than 0";
    if (!values.senderCity) errors.senderCity = "Select a city";
    if (!values.receiverCity) errors.receiverCity = "Select a city";
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSaving(true);
    setSubmitError("");

    try {
      await addShipment({
        sender: values.senderName.trim(),
        senderPhone: values.senderPhone.trim(),
        from: values.senderCity,
        senderAddress: values.senderAddress.trim(),
        receiver: values.receiverName.trim(),
        receiverPhone: values.receiverPhone.trim(),
        to: values.receiverCity,
        receiverAddress: values.receiverAddress.trim(),
        weight: values.weight,
        category: values.category,
        service: values.service,
      });
      setIsSaving(false);
      setIsBooked(true);
    } catch (err) {
      console.error(err);
      setSubmitError("Could not book the shipment. Please try again.");
      setIsSaving(false);
    }
  }

  return (
    <>
      <header>
        <Link className={styles.back} to="/dashboard">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 3L5 8l5 5" />
          </svg>
          Back to my shipments
        </Link>
        <h1 className="page-title">New shipment</h1>
        <p className="page-subtitle">
          Your tracking ID is created when you book.
        </p>
      </header>

      <div className={styles.layout}>
        <Card className={styles.formCard}>
          <form onSubmit={handleSubmit} noValidate>
            <FormSection title="Sender" columns={3}>
              <FormField
                name="senderName"
                label="Full name"
                value={values.senderName}
                onChange={handleChange}
                error={fieldErrors.senderName}
              />
              <FormField
                name="senderPhone"
                label="Phone"
                type="tel"
                value={values.senderPhone}
                onChange={handleChange}
                error={fieldErrors.senderPhone}
              />
              <FormField
                as="select"
                name="senderCity"
                label="City"
                placeholder="Select city"
                options={cities}
                value={values.senderCity}
                error={fieldErrors.senderCity}
                onChange={handleChange}
              />
              <FormField
                as="textarea"
                name="senderAddress"
                label="Pickup address"
                value={values.senderAddress}
                onChange={handleChange}
                error={fieldErrors.senderAddress}
                wide
              />
            </FormSection>

            <FormSection title="Receiver" columns={3}>
              <FormField
                name="receiverName"
                label="Full name"
                value={values.receiverName}
                onChange={handleChange}
                error={fieldErrors.receiverName}
              />
              <FormField
                name="receiverPhone"
                label="Phone"
                type="tel"
                value={values.receiverPhone}
                onChange={handleChange}
                error={fieldErrors.receiverPhone}
              />
              <FormField
                as="select"
                name="receiverCity"
                label="City"
                options={cities}
                placeholder="Select city"
                value={values.receiverCity}
                onChange={handleChange}
                error={fieldErrors.receiverCity}
              />
              <FormField
                as="textarea"
                name="receiverAddress"
                label="Delivery address"
                value={values.receiverAddress}
                onChange={handleChange}
                error={fieldErrors.receiverAddress}
                wide
              />
            </FormSection>

            <FormSection title="Parcel" columns={2}>
              <FormField
                name="weight"
                label="Weight (kg)"
                type="number"
                step="0.1"
                min="0"
                value={values.weight}
                onChange={handleChange}
                error={fieldErrors.weight}
              />
              <FormField
                as="select"
                name="category"
                label="Category"
                options={categories}
                value={values.category}
                onChange={handleChange}
              />
            </FormSection>

            <FormSection title="Delivery type">
              <DeliveryOptions
                options={deliveryTypes}
                value={values.service}
                onChange={handleChange}
              />
            </FormSection>
          </form>

          {submitError && <p className={styles.error}>{submitError}</p>}
        </Card>

        <PriceSummary
          lines={priceLines}
          total={price.total}
          onBook={handleSubmit}
          isSaving={isSaving}
          isBooked={isBooked}
          arrival={estimatedDelivery(values.service)}
        />
      </div>
    </>
  );
}
