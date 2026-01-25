import { Component, inject, OnInit } from '@angular/core';
// import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
// import { BannerComponent } from '../banner/banner.component';
// import { FooterComponent } from '../../../shared/components/footer/footer.component';
// import { ServicesComponent } from "../services/services.component";
// import { PricingComponent } from "../pricing/pricing.component";
// import { ClientsComponent } from '../clients/clients.component';
// import { AboutComponent } from '../about/about.component';
// import { LoginSignupComponent } from '../../authentication/login-signup/login-signup.component';
import { MetaService } from '../../../shared/services/meta.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  MessageCircle,
  Shield,
  Zap,
  Users,
  ArrowRight,
  Sparkles,
  Shuffle,
  Globe,
  Heart,
  Star,
  CheckCircle2,
  LucideAngularModule
} from 'lucide-angular';
import { ThemeToggleComponent } from '../../../shared/components/theme-toggle/theme-toggle.component';
interface Feature {
  icon: any;
  title: string;
  description: string;
}
interface Stat {
  value: string;
  label: string;
}
interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  content: string;
}
interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  popular: boolean;
}



@Component({
  selector: 'app-home-content',
  imports: [
    // NavbarComponent,
    // BannerComponent,
    // ServicesComponent,
    // AboutComponent,
    // ClientsComponent,
    // PricingComponent,
    // FooterComponent,
    CommonModule, LucideAngularModule, ThemeToggleComponent
  ],
  templateUrl: './home-content.component.html',
  styleUrl: './home-content.component.scss'
})
export class HomeContentComponent implements OnInit {

  private readonly metaService: MetaService = inject(MetaService);



  ngOnInit(): void {
    this.metaService.updateMetaTags([
      {
        name: 'description',
        content: 'Blabster is a free random chat platform where you can instantly connect with strangers and make new friends. Chat anonymously, anytime, anywhere.'
      },
      {
        name: 'keywords',
        content: 'random chat, chat with strangers, anonymous chat, online chatting, free chat app, Blabster chat, meet new people'
      },
      {
        name: 'author',
        content: 'Blabster Team'
      },
      {
        name: 'robots',
        content: 'index, follow'
      }
    ]);

    this.metaService.setCanonicalURL();
    this.metaService.initializeMetaData();
  }

  MessageCircleIcon = MessageCircle;
  ShuffleIcon = Shuffle;
  ZapIcon = Zap;
  ShieldIcon = Shield;
  UsersIcon = Users;
  GlobeIcon = Globe;
  SparklesIcon = Sparkles;
  ArrowRightIcon = ArrowRight;
  CheckCircle2Icon = CheckCircle2;
  StarIcon = Star;
  HeartIcon = Heart;
  features: Feature[] = [
    {
      icon: Shuffle,
      title: 'Random Chat',
      description: 'Meet new people instantly with our random matching feature'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Real-time messaging with instant delivery and read receipts'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'End-to-end encryption keeps your conversations safe'
    },
    {
      icon: Users,
      title: 'Group Chats',
      description: 'Create groups with unlimited members and rich media sharing'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect with people from around the world in seconds'
    },
    {
      icon: Sparkles,
      title: 'Smart Features',
      description: 'AI-powered suggestions and smart reply recommendations'
    }
  ];
  stats: Stat[] = [
    { value: '10M+', label: 'Active Users' },
    { value: '50M+', label: 'Messages Daily' },
    { value: '150+', label: 'Countries' },
    { value: '99.9%', label: 'Uptime' }
  ];
  testimonials: Testimonial[] = [
    {
      name: 'Alex Turner',
      role: 'Content Creator',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      content: 'Blabster\'s random chat feature helped me connect with my best friend from across the globe!'
    },
    {
      name: 'Sarah Chen',
      role: 'Student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      content: 'The interface is so clean and intuitive. I love using Blabster for all my conversations.'
    },
    {
      name: 'Mike Johnson',
      role: 'Developer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      content: 'Finally a chat app that prioritizes both privacy and user experience. Highly recommend!'
    }
  ];
  pricingPlans: PricingPlan[] = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['Unlimited messaging', 'Random chat access', 'Basic themes', 'Mobile app access'],
      popular: false
    },
    {
      name: 'Pro',
      price: '$9.99',
      period: '/month',
      features: ['Everything in Free', 'Priority matching', 'Custom themes', 'No ads', 'Read receipts'],
      popular: true
    },
    {
      name: 'Premium',
      price: '$19.99',
      period: '/month',
      features: ['Everything in Pro', 'Verified badge', 'Advanced filters', 'Priority support', 'Analytics'],
      popular: false
    }
  ];
  constructor(private router: Router) { }
  navigateToChat(): void {
    this.router.navigate(['/random-chat']);
  }
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }


}
