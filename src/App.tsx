import AlertBox from "./components/AlertBox";
import ProductDisplay from "./components/ProductDisplay";
import UserProfileCard from "./components/UserProfileCard";
// import { useState } from "react";

function App() {
  return (
    <div>
      <div>
        <AlertBox type={"success"} message="Great Success now I feel like we're making progress" onClose={() => alert('Closing Alert')}>
          <p>Good Job! keep up the great work!</p>
        </AlertBox>
      </div>
      <div>
        <AlertBox type={"error"} message="An Error has occurred do you know what you're doing?" onClose={() => alert('Closing Alert')}>
          <p>Let's rethink this one! Please try again.</p>
        </AlertBox>
      </div>
      <div>
        <AlertBox type={"warning"} message="This is a warning please pay attention" onClose={() => alert('Closing Alert')}>
          <p>STOP!, take a deep breath, now grab some coffee!</p>
        </AlertBox>
      </div>
      <div>
        <AlertBox type={"info"} message="Here is some interesting info" onClose={() => alert('Closing Alert')}>
          <p>I think you're starting to get the hang of this!</p>
        </AlertBox>
      </div>
      <ProductDisplay
      product={product}
      showDescription={true}
      showStockStatus={true}
      onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}
      >
        <div className="text-sm text-gray-500">
          Free shipping available
        </div>
      </ProductDisplay>
      <UserProfileCard
        user={user}
        showEmail={true}
        showRole={true}
        onEdit={(userId) => alert(`Editing user ${userId}`)}
>
      <div className="text-sm text-gray-500">
        Last login: 2 hours ago
      </div>
      </UserProfileCard>
    </div>

  );

}

const product = {
  id: '1',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  imageUrl: 'https://images.pexels.com/photos/28920288/pexels-photo-28920288/free-photo-of-modern-white-wireless-headphones-on-gray-surface.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  inStock: true
};

const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLJYx_e9V8IkRRoYWjnEhSZpgmZGmAcLPCR4KK13bHeQ&s=10'
};



// const App = () => {
//   const [showAlert, setShowAlert] = useState(false);
//   const [cartItems, setCartItems] = useState<string[]>([]);

//   const handleAddToCart = (productId: string) => {
//     setCartItems([...cartItems, productId]);
//     setShowAlert(true);
//   };

//   return (
//     <div className="p-4">
//       {showAlert && (
//         <AlertBox
//           type="success"
//           message="Product added to cart!"
//           onClose={() => setShowAlert(false)}
//         />
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
//         <UserProfileCard
//           user={user}
//           showEmail={true}
//           showRole={true}
//         />

//         <ProductDisplay
//           product={product}
//           showDescription={true}
//           showStockStatus={true}
//           onAddToCart={handleAddToCart}
//         />
//       </div>
//     </div>
//   );
// };

export default App;