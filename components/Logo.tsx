import { motion } from 'framer-motion'
import Image from 'next/image'
import React from 'react'

export default function Nav() {
  return (
    <motion.div
      className="flex items-center justify-center"
      // initial={{ opacity: 0, x: -20 }}
      // animate={{ opacity: 1, x: 0 }}
      // transition={{ duration: 0.5 }}
      >
      <Image
        src="/images/planetrix-logo.svg"
        alt="Logo"
        width={369}
        height={100}
        className=''
      />
    </motion.div>
  );
}