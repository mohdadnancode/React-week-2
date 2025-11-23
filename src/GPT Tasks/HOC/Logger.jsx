import React, { useEffect } from "react";

function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    useEffect(() => {
      console.log(`${WrappedComponent.name} mounted`);
    }, []);

    return (
      <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
        <WrappedComponent {...props} />
      </div>
    );
  };
}

export default withLogger;
