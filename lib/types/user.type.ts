export interface User {
  id: string; // Unique buyer ID
  name: string; // Name of the buyer
  email: string; // Email address
  phone?: string; // Phone number (optional)
  address?: string; // Default shipping address (optional)
}
