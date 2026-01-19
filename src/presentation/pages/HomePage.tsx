
import { memo } from 'react';
import { motion } from 'framer-motion';

function HomePage() {
  const text = 'Welcome to Main Page';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // задержка между буквами
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <div style={{ width: '80vw', margin: '20px', display: 'flex', justifyContent: 'center' }}>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
        <motion.h1
          style={{fontSize:"3rem",color:"#CC0101",display:"flex",flexWrap:"wrap",}}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {text.split('').map((char, index) => (
            <motion.span key={index} variants={letterVariants}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}

        </motion.h1>
      </div>
    </div>
  );
}

export default memo(HomePage);
