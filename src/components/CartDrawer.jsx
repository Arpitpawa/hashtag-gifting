import { X } from "lucide-react";

function CartDrawer({ open, setOpen }) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-50 flex justify-end">

      {/* Overlay */}

      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      ></div>


      {/* Drawer */}

      <div className="relative w-[85%] max-w-md bg-white h-full p-6 shadow-xl">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-lg font-semibold">
            Your Cart
          </h2>

          <button onClick={() => setOpen(false)}>
            <X size={22}/>
          </button>

        </div>

        <p className="text-gray-500">
          Your cart is empty
        </p>

      </div>

    </div>

  );
}

export default CartDrawer;