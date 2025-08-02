import { useState } from 'react';

// Main App component
const App = () => {
  // State variables for managing the input form data
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // State variables for displaying the profile card data
  const [cardName, setCardName] = useState('Name Placeholder');
  const [cardTitle, setCardTitle] = useState('Title Placeholder');
  const [cardBio, setCardBio] = useState('Bio Placeholder');
  const [cardImageUrl, setCardImageUrl] = useState('https://placehold.co/150x150/cccccc/333333?text=Photo');
  
  // This function handles the form submission
  const handleSubmit = (event) => {
    // Prevent the default form submission behavior
    event.preventDefault();
    
    // Update the profile card state with the form input values
    setCardName(name || 'Name Placeholder');
    setCardTitle(title || 'Title Placeholder');
    setCardBio(bio || 'Bio Placeholder');
    setCardImageUrl(imageUrl || 'https://placehold.co/150x150/cccccc/333333?text=Photo');
  };

  return (
    <div style={{ fontFamily: 'sans-serif', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f0f0', padding: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', maxWidth: '800px', width: '100%' }}>
        
        {/* --- Input Form Section --- */}
        <form 
          onSubmit={handleSubmit}
          style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
        >
          <h1 style={{ fontSize: '1.5em', marginBottom: '20px', textAlign: 'center' }}>Create a Profile Card</h1>
          
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Name</label>
            <input 
              type="text" 
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="title" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Title</label>
            <input 
              type="text" 
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="bio" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Bio</label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px', minHeight: '80px' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="imageUrl" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Photo URL</label>
            <input 
              type="text" 
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>

          <button 
            type="submit" 
            style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1em' }}
          >
            Update Card
          </button>
        </form>
        
        {/* --- Profile Card Display Section --- */}
        <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5em', marginBottom: '20px' }}>Profile Card</h2>
          
          <div style={{ display: 'inline-block', padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
            <img 
              src={cardImageUrl} 
              alt="Profile" 
              style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', marginBottom: '15px' }} 
            />
            <h3 style={{ fontSize: '1.2em', margin: '0' }}>{cardName}</h3>
            <p style={{ margin: '5px 0 10px', color: '#555' }}>{cardTitle}</p>
            <p style={{ margin: '0', fontSize: '0.9em', lineHeight: '1.4', color: '#777', maxWidth: '300px' }}>{cardBio}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
