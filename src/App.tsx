import { AmigoForm } from "@amigo/amigo-form-renderer-react";

function App() {
  const handleSubmitted = (result: any) => {
    // If internal API submit happened:
    if (result?.response !== undefined) {
      console.log(" Submit Payload:", result);
      return;
    }

    // If no submitApiUrl present, result is just the payload
    console.log(" Submitted Payload (no API):", result);
  };

  const handleSubmitFailed = (err: any) => {
    console.error(" Submit Failed:", err);
  };

  const handleCancelled = () => {
    console.log(" Cancelled");
  };

  return (
      <AmigoForm
        formId="87720423-8bea-4362-a33a-00192c5afa04"
        onSubmitted={handleSubmitted}
        onSubmitFailed={handleSubmitFailed}
        onCancelled={handleCancelled}
      />
  );
}

export default App;
