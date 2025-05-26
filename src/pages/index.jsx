import ContactSection from '@/sections/ContactSection'
import Fifth from '@/sections/Fifth'
import Fourth from '@/sections/Fourth'
import Hero from '@/sections/Hero'
import Second from '@/sections/Second'
import Seventh from '@/sections/Seventh'
import SocialSection from '@/sections/SocialSection'
import Third from '@/sections/Third'
import Work from '@/sections/Work'

export const metadata = {
  title: 'Dialog',
}

export default function () {
  return (
    <>
      <Hero />
      <Second />
      <Third />
      <Fourth />
      <Fifth />
      <Work />
      <Seventh />
      <SocialSection />
      <ContactSection />
    </>
  )
}
