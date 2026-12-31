import { useEffect, useRef } from "react";

function IFrame() {
    // ********** I-Frame Functionality ********** //
    // Parent to iframe //
    const iframeRef = useRef(null);

    const sendMessage = () => {

        iframeRef.current.contentWindow.postMessage(
            {
                type: "USER_INFO",
                name: "Vaibhav"
            },
            "http://localhost:5174"
        );

    };

    // Iframe to parent
    useEffect(() => {

      const handleMessage = (event) => {

          if (event.origin !== "http://localhost:5174") {
              return;
          }

          console.log("Message from Child:", event.data);

      };

      window.addEventListener("message", handleMessage);

      return () => {
          window.removeEventListener("message", handleMessage);
      };

    }, []);


    return (
        <>
            <hr />

            <section>
                <button 
                    className="btn btn-primary" 
                    type="button" onClick={sendMessage}
                >
                    Send Message
                </button>

                <div className="ratio ratio-16x9 mt-3 mb-5">
                    <iframe
                    ref={iframeRef}
                    src="http://localhost:5174"
                    title="Simple react child application"
                    ></iframe>
                </div>
            </section>
        </>        
    )
}

export default IFrame;