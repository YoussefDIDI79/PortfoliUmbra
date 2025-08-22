export const portfolioData = {
  personalInfo: [
    { 
      label: 'about.personalInfo.location', 
      value: 'Rabat, Maroc', 
      color: 'bg-blue-500' 
    },
    { 
      label: 'about.personalInfo.availability', 
      value: 'Disponible', 
      color: 'bg-green-500' 
    },
    { 
      label: 'about.personalInfo.phone', 
      value: '+212 762 267 007', 
      color: 'bg-purple-500' 
    },
    { 
      label: 'about.personalInfo.email', 
      value: 'youssefdidi792@gmail.com', 
      color: 'bg-cyan-500' 
    },
  ],
  
  experience: [
    {
      period: 'Juillet – Août 2024',
      title: 'experience.training1.title',
      location: 'experience.training1.location',
      tasks: [
        'experience.training1.task1',
        'experience.training1.task2',
        'experience.training1.task3',
      ],
      color: '#10B981',
      image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    },
    {
      period: 'Nov - Déc 2023',
      title: 'experience.job1.title',
      location: 'experience.job1.location',
      tasks: [
        'experience.job1.task1',
        'experience.job1.task2',
        'experience.job1.task3',
      ],
      color: '#3B82F6',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    },
    {
      period: 'Jul - Nov 2023',
      title: 'experience.job2.title',
      location: 'experience.job2.location',
      tasks: [
        'experience.job2.task1',
        'experience.job2.task2',
        'experience.job2.task3',
      ],
      color: '#8B5CF6',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    },
    {
      period: 'Avr - Juin 2023',
      title: 'experience.job3.title',
      location: 'experience.job3.location',
      tasks: [
        'experience.job3.task1',
        'experience.job3.task2',
        'experience.job3.task3',
      ],
      color: '#06B6D4',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    },
    {
      period: 'Mai – Juin 2022',
      title: 'experience.job4.title',
      location: 'experience.job4.location',
      tasks: [
        'experience.job4.task1',
        'experience.job4.task2',
        'experience.job4.task3',
      ],
      color: '#F59E0B',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
    },
  ],

  education: [
    {
      title: 'education.degree1',
      institution: 'education.institution1',
      period: 'Oct 2024 - Présent',
      gradient: 'from-blue-500 to-purple-600',
      colorClass: 'text-blue-600',
    },
    {
      title: 'education.degree2',
      institution: 'education.institution2',
      period: '2021 - 2023',
      mention: 'education.mention',
      gradient: 'from-purple-500 to-blue-600',
      colorClass: 'text-purple-600',
    },
    {
      title: 'education.degree3',
      institution: 'education.institution3',
      period: '2020 - 2021',
      gradient: 'from-green-500 to-blue-600',
      colorClass: 'text-green-600',
    },
  ],

  certifications: [
    {
      name: 'education.cert1',
      icon: 'network',
      bgColor: 'bg-blue-500',
    },
    {
      name: 'education.cert2',
      icon: 'code',
      bgColor: 'bg-purple-500',
    },
    {
      name: 'education.cert3',
      icon: 'code',
      bgColor: 'bg-green-500',
    },
    {
      name: 'education.cert4',
      icon: 'code',
      bgColor: 'bg-orange-500',
    },
    {
      name: 'education.cert5',
      icon: 'volunteer',
      bgColor: 'bg-pink-500',
    },
    {
      name: 'education.cert6',
      icon: 'volunteer',
      bgColor: 'bg-cyan-500',
    },
  ],

  skillCategories: [
    {
      title: 'skills.programming',
      icon: 'programming',
      gradient: 'from-blue-500 to-purple-600',
      skills: [
        { name: 'C/C++', level: 92 },
        { name: 'Java', level: 88 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 95 },
      ],
    },
    {
      title: 'skills.systems',
      icon: 'systems',
      gradient: 'from-purple-500 to-blue-600',
      skills: [
        { name: 'Linux (Kali, Ubuntu, Fedora)', level: 90 },
        { name: 'Windows', level: 85 },
        { name: 'Cisco CCNA1', level: 88 },
        { name: 'Réseaux informatiques', level: 92 },
      ],
    },
    {
      title: 'skills.ai',
      icon: 'ai',
      gradient: 'from-cyan-500 to-purple-600',
      skills: [
        { name: 'MySQL', level: 90 },
        { name: 'Microsoft Office', level: 95 },
        { name: 'MERISE', level: 88 },
        { name: 'UML', level: 85 },
      ],
    },
  ],

  languages: [
    {
      name: 'skills.arabic',
      level: 'skills.nativeLevel',
      bgColor: 'bg-green-500',
    },
    {
      name: 'skills.french',
      level: 'skills.goodLevel',
      bgColor: 'bg-blue-500',
    },
    {
      name: 'skills.english',
      level: 'skills.goodLevel',
      bgColor: 'bg-purple-500',
    },
  ],
};
