import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Floor from '@/components/Floor';
import Fight from '@/components/Fight';
import Recovery from '@/components/Recovery';
import Bar from '@/components/Bar';
import Membership from '@/components/Membership';
import Visit from '@/components/Visit';
import Motion from '@/components/Motion';
export default function Page() {
  return <><a className="skip" href="#floor">Skip to content</a><Header /><main><Hero /><Floor /><Fight /><Recovery /><Bar /><Membership /><Visit /></main><Motion /></>;
}
