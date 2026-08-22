 # MonoGAN - A Generative Adversarial Network System
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#monogan---a-generative-adversarial-network-system)
[![Python](https://camo.githubusercontent.com/fd4ca6efc337ad5f391ab989ebaeb6a628cc3f24e3b3f39ef1a0beca9d22f441/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f507974686f6e2d332e382532422d626c7565)](https://camo.githubusercontent.com/fd4ca6efc337ad5f391ab989ebaeb6a628cc3f24e3b3f39ef1a0beca9d22f441/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f507974686f6e2d332e382532422d626c7565) [![Status](https://camo.githubusercontent.com/b411594136144442e4c5e6e2e2d63ee7461762fbe5e2eb0e5abbbec3fd812845/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f7374617475732d6163746976652d73756363657373)](https://camo.githubusercontent.com/b411594136144442e4c5e6e2e2d63ee7461762fbe5e2eb0e5abbbec3fd812845/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f7374617475732d6163746976652d73756363657373) [![License](https://camo.githubusercontent.com/b8cadaa967891081f8f165695470689986c028821dd8a040132f6e661795dc0d/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f6c6963656e73652d4d49542d626c7565)](https://camo.githubusercontent.com/b8cadaa967891081f8f165695470689986c028821dd8a040132f6e661795dc0d/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f6c6963656e73652d4d49542d626c7565)

A visually striking, modern web application for interacting with Generative Adversarial Networks (GANs)

[Features](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#features) • [Tech Stack](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#tech-stack) • [Installation](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#installation) • [Usage](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#usage) • [Project Structure](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#project-structure)

---

## Overview
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#overview)
MonoGAN is an interactive dashboard built with Python and Streamlit that showcases GAN concepts through a futuristic, dark-mode interface. It allows users to generate monochromatic AI-driven mock images, adjust generation parameters, and monitor simulated training metrics in real-time.

### Visual Aesthetic
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#visual-aesthetic)
The user interface adheres to a premium, dark monochrome design (black, charcoal, grey, white) with the following characteristics:

- **Glassmorphism Panels:** Translucent, frosted glass cards with soft drop-shadows
- **Dynamic Interactions:** Hover zoom effects on generated images and smooth transitions on interactive buttons
- **Minimalist Design:** Clean lines, sleek typography (Inter), and an immersive interface
- **Custom Theming:** Vanilla CSS provides a standalone, premium web-app experience

---

## Features
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#features)

- **Image Generation Dashboard**

- Control latent vector noise dimensions (Z-dim)
- Adjust the number of generated samples (1-9)
- View grid display of mock-generated monochromatic images
- Real-time preview of GAN output
- **Live Training Monitor**

- Track GAN training progression across epochs
- Real-time progress bars and metric tracking
- Monitor Discriminator and Generator loss values
- Visual representation of training dynamics
- **Interactive System Controls**

- Start, Stop, and Reset buttons for training simulation
- Full control over generation parameters
- Responsive user interface with instant feedback
- **Professional User Experience**

- Custom CSS styling with glassmorphism effects
- Smooth animations and transitions
- Dark-mode interface optimized for visual clarity
- Fully responsive design

---

## Tech Stack
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#tech-stack)

- **Backend:** Python 3.8+, Streamlit
- **Data & Visualization:** NumPy, Pillow (PIL)
- **Frontend Styling:** Vanilla CSS with Glassmorphism effects
- **Architecture:** Session state management for interactive components

---

## Installation
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#installation)

### Prerequisites
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#prerequisites)

- Python 3.8 or higher
- pip (Python package manager)

### Setup Instructions
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#setup-instructions)

1. **Clone the repository:**

```
git clone https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system.git
cd MonoGAN
```
2. **Create a virtual environment (recommended):**

```
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```
3. **Install dependencies:**

```
pip install -r requirements.txt
```

Or install manually:

```
pip install streamlit numpy pillow
```

---

## Usage
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#usage)

1. **Navigate to the project directory:**

```
cd MonoGAN
```
2. **Run the Streamlit application:**

```
streamlit run app.py
```
3. **Open your browser:**

- Local server address: `http://localhost:8501`
- The application will load automatically
4. **Interact with the Dashboard:**

- Adjust the "Latent Vector Noise" slider to control noise levels
- Set the "Number of Samples" for generation
- Click "Generate Samples" to create new images
- Use Training Status buttons to simulate model training

---

## Project Structure
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#project-structure)

```
MonoGAN/
├── app.py              # Main Streamlit application
├── style.css           # Custom CSS styling (Glassmorphism)
├── README.md           # Project documentation
├── requirements.txt    # Python dependencies
└── images/            # Generated sample outputs (optional)
```

### File Descriptions
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#file-descriptions)

- **app.py:** Core application logic with Streamlit UI components, mock image generation, and session state management
- **style.css:** Custom CSS with glassmorphism effects, dark theme, hover animations, and responsive design
- **requirements.txt:** Project dependencies for easy setup

---

## How It Works
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#how-it-works)

### Mock Image Generation
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#mock-image-generation)
The application generates monochromatic abstract gradient images using:

- Noise generation with controlled levels
- Smooth gradient overlays using exponential functions
- 128x128 pixel grayscale outputs
- Real-time rendering via PIL

### Training Simulation
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#training-simulation)

- Mock training loop simulation with epoch tracking
- Configurable Generator and Discriminator loss metrics
- Interactive progress visualization
- Session state preservation for smooth user experience

### UI Customization
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#ui-customization)

- Streamlit page configuration for optimal layout
- CSS injection for dark-mode aesthetic
- Custom component styling with CSS variables
- Responsive grid system for image display

---

## Contributing
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#contributing)
Contributions are welcome! To contribute to MonoGAN:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#license)
This project is licensed under the MIT License - see the LICENSE file for details.

---

## Author
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#author)
**Bhagavathimurugesan816**

- GitHub: [@Bhagavathimurugesan816](https://github.com/Bhagavathimurugesan816)
- Project: [MonoGAN Repository](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system)

---

## Support
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#support)
If you encounter any issues or have questions, please open an issue on the GitHub repository.

---

## Acknowledgments
[](https://github.com/Bhagavathimurugesan816/MonoGAN---A-Generative-Adversarial-Network-system#acknowledgments)

- Built with [Streamlit](https://streamlit.io/)
- Powered by [NumPy](https://numpy.org/) and [Pillow](https://python-pillow.org/)
- Inspired by Generative Adversarial Networks research 
---

File updated and authored for a clearer developer onboarding experience.
