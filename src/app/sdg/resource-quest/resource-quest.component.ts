import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as GlobalVariables from '../globals/globals';
import * as $ from 'jquery';

@Component({
  selector: 'app-resource-quest',
  templateUrl: './resource-quest.component.html',
  styleUrls: ['./resource-quest.component.css']
})
export class ResourceQuestComponent implements OnInit {
  
  lang = 1;
  searchText: string = '';
  
  // Translation object for UI text
  translations = {
    title: {
      1: 'Resources Library',
      2: 'Bibliothèque de ressources',
      3: 'Biblioteca de recursos',
      4: 'Biblioteca de Recursos',
      5: '리소스 라이브러리',
      6: 'مكتبة الموارد'
    },
    subtitle: {
      1: 'Explore our comprehensive collection of sustainable development goals, targets, and indicators',
      2: 'Explorez notre collection complète d\'objectifs de développement durable, de cibles et d\'indicateurs',
      3: 'Explore nuestra colección completa de objetivos de desarrollo sostenible, metas e indicadores',
      4: 'Explore nossa coleção abrangente de objetivos de desenvolvimento sustentável, metas e indicadores',
      5: '지속 가능한 개발 목표, 목표 및 지표에 대한 포괄적인 컬렉션 탐색',
      6: 'استكشف مجموعتنا الشاملة من أهداف التنمية المستدامة والغايات والمؤشرات'
    },
    searchPlaceholder: {
      1: 'Search resources by target or indicator...',
      2: 'Rechercher des ressources par cible ou indicateur...',
      3: 'Buscar recursos por meta o indicador...',
      4: 'Pesquisar recursos por meta ou indicador...',
      5: '목표 또는 지표별로 리소스 검색...',
      6: 'البحث عن الموارد حسب الهدف أو المؤشر...'
    },
    noResults: {
      1: 'No resources found matching your search criteria.',
      2: 'Aucune ressource trouvée correspondant à vos critères de recherche.',
      3: 'No se encontraron recursos que coincidan con sus criterios de búsqueda.',
      4: 'Nenhum recurso encontrado correspondente aos seus critérios de pesquisa.',
      5: '검색 기준과 일치하는 리소스를 찾을 수 없습니다.',
      6: 'لم يتم العثور على موارد تطابق معايير البحث الخاصة بك.'
    },
    clearSearch: {
      1: 'Clear Search',
      2: 'Effacer la recherche',
      3: 'Borrar búsqueda',
      4: 'Limpar pesquisa',
      5: '검색 지우기',
      6: 'مسح البحث'
    },
    target: {
      1: 'Target',
      2: 'Cible',
      3: 'Meta',
      4: 'Meta',
      5: '목표',
      6: 'الهدف'
    },
    year: {
      1: 'Year',
      2: 'Année',
      3: 'Año',
      4: 'Ano',
      5: '연도',
      6: 'السنة'
    },
    footerInfo: {
      1: 'This resource library provides information about SDG 6 (Clean Water and Sanitation) targets and indicators. For more detailed information, please refer to the official UN SDG documentation.',
      2: 'Cette bibliothèque de ressources fournit des informations sur l\'ODD 6 (Eau propre et assainissement) cibles et indicateurs. Pour plus d\'informations détaillées, veuillez vous référer à la documentation officielle des ODD des Nations Unies.',
      3: 'Esta biblioteca de recursos proporciona información sobre el ODS 6 (Agua limpia y saneamiento) metas e indicadores. Para obtener información más detallada, consulte la documentación oficial de los ODS de la ONU.',
      4: 'Esta biblioteca de recursos fornece informações sobre o ODS 6 (Água Limpa e Saneamento) metas e indicadores. Para informações mais detalhadas, consulte a documentação oficial dos ODS da ONU.',
      5: '이 리소스 라이브러리는 SDG 6(깨끗한 물과 위생) 목표 및 지표에 대한 정보를 제공합니다. 자세한 내용은 UN SDG 공식 문서를 참조하십시오.',
      6: 'توفر مكتبة الموارد هذه معلومات حول الهدف 6 من أهداف التنمية المستدامة (المياه النظيفة والصرف الصحي) والغايات والمؤشرات. لمزيد من المعلومات التفصيلية، يرجى الرجوع إلى وثائق أهداف التنمية المستدامة الرسمية للأمم المتحدة.'
    }
  };
  
  // Demo data for targets and indicators with multi-language support
  targets = [
    {
      id: '6.1',
      name: 'By 2030, achieve universal and equitable access to safe and affordable drinking water for all',
      name_fr: 'D\'ici à 2030, assurer l\'accès universel et équitable à l\'eau potable, à un coût abordable',
      name_es: 'De aquí a 2030, lograr el acceso universal y equitativo al agua potable a un precio asequible para todos',
      name_pt: 'Até 2030, alcançar o acesso universal e equitativo à água potável e segura para todos',
      name_ko: '2030년까지 모두를 위한 안전하고 저렴한 식수에 대한 보편적이고 공평한 접근 달성',
      name_ar: 'تحقيق الوصول الشامل والمنصف إلى مياه الشرب المأمونة والميسورة التكلفة للجميع بحلول عام 2030',
      year: '2015',
      indicators: [
        {
          id: '6.1.1',
          name: 'Proportion of population using safely managed drinking water services',
          name_fr: 'Proportion de la population utilisant des services d\'alimentation en eau potable gérés en toute sécurité',
          name_es: 'Proporción de la población que utiliza servicios de suministro de agua potable gestionados de manera segura',
          name_pt: 'Proporção da população que utiliza serviços de água potável geridos de forma segura',
          name_ko: '안전하게 관리되는 식수 서비스를 이용하는 인구 비율',
          name_ar: 'نسبة السكان الذين يستخدمون خدمات مياه الشرب المدارة بأمان'
        }
      ]
    },
    {
      id: '6.2',
      name: 'By 2030, achieve access to adequate and equitable sanitation and hygiene for all',
      name_fr: 'D\'ici à 2030, assurer l\'accès de tous à des services d\'assainissement et d\'hygiène adéquats et équitables',
      name_es: 'De aquí a 2030, lograr el acceso a servicios de saneamiento e higiene adecuados y equitativos para todos',
      name_pt: 'Até 2030, alcançar o acesso a saneamento e higiene adequados e equitativos para todos',
      name_ko: '2030년까지 모두를 위한 적절하고 공평한 위생 및 위생에 대한 접근 달성',
      name_ar: 'تحقيق الوصول إلى خدمات الصرف الصحي والنظافة الصحية الملائمة والمنصفة للجميع بحلول عام 2030',
      year: '2015',
      indicators: [
        {
          id: '6.2.1',
          name: 'Proportion of population using safely managed sanitation services',
          name_fr: 'Proportion de la population utilisant des services d\'assainissement gérés en toute sécurité',
          name_es: 'Proporción de la población que utiliza servicios de saneamiento gestionados de manera segura',
          name_pt: 'Proporção da população que utiliza serviços de saneamento geridos de forma segura',
          name_ko: '안전하게 관리되는 위생 서비스를 이용하는 인구 비율',
          name_ar: 'نسبة السكان الذين يستخدمون خدمات الصرف الصحي المدارة بأمان'
        }
      ]
    },
    {
      id: '6.3',
      name: 'By 2030, improve water quality by reducing pollution, eliminating dumping and minimizing release of hazardous chemicals',
      name_fr: 'D\'ici à 2030, améliorer la qualité de l\'eau en réduisant la pollution, en éliminant l\'immersion de déchets',
      name_es: 'De aquí a 2030, mejorar la calidad del agua reduciendo la contaminación, eliminando el vertimiento',
      name_pt: 'Até 2030, melhorar a qualidade da água, reduzindo a poluição, eliminando despejo',
      name_ko: '2030년까지 오염을 줄이고 투기를 제거하여 수질 개선',
      name_ar: 'تحسين نوعية المياه بحلول عام 2030 من خلال الحد من التلوث',
      year: '2015',
      indicators: [
        {
          id: '6.3.1',
          name: 'Proportion of wastewater safely treated',
          name_fr: 'Proportion des eaux usées traitées en toute sécurité',
          name_es: 'Proporción de aguas residuales tratadas de manera segura',
          name_pt: 'Proporção de águas residuais tratadas com segurança',
          name_ko: '안전하게 처리된 폐수 비율',
          name_ar: 'نسبة مياه الصرف الصحي المعالجة بأمان'
        },
        {
          id: '6.3.2',
          name: 'Proportion of bodies of water with good ambient water quality',
          name_fr: 'Proportion de masses d\'eau de bonne qualité',
          name_es: 'Proporción de masas de agua con buena calidad del agua ambiente',
          name_pt: 'Proporção de corpos de água com boa qualidade da água ambiente',
          name_ko: '양호한 주변 수질을 가진 수역의 비율',
          name_ar: 'نسبة المسطحات المائية ذات نوعية المياه المحيطة الجيدة'
        }
      ]
    },
    {
      id: '6.4',
      name: 'By 2030, substantially increase water-use efficiency across all sectors',
      name_fr: 'D\'ici à 2030, augmenter considérablement l\'utilisation rationnelle des ressources en eau',
      name_es: 'De aquí a 2030, aumentar considerablemente el uso eficiente de los recursos hídricos',
      name_pt: 'Até 2030, aumentar substancialmente a eficiência do uso da água',
      name_ko: '2030년까지 모든 부문에서 물 사용 효율성을 크게 높임',
      name_ar: 'زيادة كفاءة استخدام المياه بشكل كبير في جميع القطاعات بحلول عام 2030',
      year: '2015',
      indicators: [
        {
          id: '6.4.1',
          name: 'Change in water-use efficiency over time',
          name_fr: 'Évolution de l\'efficacité de l\'utilisation de l\'eau au fil du temps',
          name_es: 'Cambio en la eficiencia del uso del agua a lo largo del tiempo',
          name_pt: 'Mudança na eficiência do uso da água ao longo do tempo',
          name_ko: '시간 경과에 따른 물 사용 효율성의 변화',
          name_ar: 'التغير في كفاءة استخدام المياه مع مرور الوقت'
        },
        {
          id: '6.4.2',
          name: 'Level of water stress: freshwater withdrawal as a proportion of available freshwater resources',
          name_fr: 'Niveau de stress hydrique: prélèvement d\'eau douce en proportion des ressources disponibles',
          name_es: 'Nivel de estrés hídrico: extracción de agua dulce como proporción de los recursos disponibles',
          name_pt: 'Nível de estresse hídrico: retirada de água doce como proporção dos recursos disponíveis',
          name_ko: '물 스트레스 수준: 사용 가능한 담수 자원 대비 담수 취수 비율',
          name_ar: 'مستوى الإجهاد المائي: سحب المياه العذبة كنسبة من الموارد المتاحة'
        }
      ]
    },
    {
      id: '6.5',
      name: 'By 2030, implement integrated water resources management at all levels',
      name_fr: 'D\'ici à 2030, mettre en œuvre une gestion intégrée des ressources en eau à tous les niveaux',
      name_es: 'De aquí a 2030, implementar la gestión integrada de los recursos hídricos a todos los niveles',
      name_pt: 'Até 2030, implementar a gestão integrada dos recursos hídricos em todos os níveis',
      name_ko: '2030년까지 모든 수준에서 통합 물 자원 관리 구현',
      name_ar: 'تنفيذ الإدارة المتكاملة لموارد المياه على جميع المستويات بحلول عام 2030',
      year: '2015',
      indicators: [
        {
          id: '6.5.1',
          name: 'Degree of integrated water resources management implementation',
          name_fr: 'Degré de mise en œuvre de la gestion intégrée des ressources en eau',
          name_es: 'Grado de implementación de la gestión integrada de los recursos hídricos',
          name_pt: 'Grau de implementação da gestão integrada dos recursos hídricos',
          name_ko: '통합 물 자원 관리 이행 정도',
          name_ar: 'درجة تنفيذ الإدارة المتكاملة لموارد المياه'
        },
        {
          id: '6.5.2',
          name: 'Proportion of transboundary basin area with an operational arrangement for water cooperation',
          name_fr: 'Proportion de la superficie des bassins transfrontières dotée d\'un arrangement opérationnel',
          name_es: 'Proporción del área de cuencas transfronterizas con un acuerdo operacional',
          name_pt: 'Proporção da área de bacias transfronteiriças com acordo operacional',
          name_ko: '물 협력을 위한 운영 협정이 있는 국경 간 유역 면적 비율',
          name_ar: 'نسبة مساحة الأحواض العابرة للحدود مع ترتيب تشغيلي للتعاون المائي'
        }
      ]
    },
    {
      id: '6.6',
      name: 'By 2020, protect and restore water-related ecosystems',
      name_fr: 'D\'ici à 2020, protéger et restaurer les écosystèmes liés à l\'eau',
      name_es: 'De aquí a 2020, proteger y restablecer los ecosistemas relacionados con el agua',
      name_pt: 'Até 2020, proteger e restaurar ecossistemas relacionados com a água',
      name_ko: '2020년까지 물 관련 생태계 보호 및 복원',
      name_ar: 'حماية واستعادة النظم الإيكولوجية المتعلقة بالمياه بحلول عام 2020',
      year: '2015',
      indicators: [
        {
          id: '6.6.1',
          name: 'Change in the extent of water-related ecosystems over time',
          name_fr: 'Évolution de l\'étendue des écosystèmes liés à l\'eau au fil du temps',
          name_es: 'Cambio en la extensión de los ecosistemas relacionados con el agua a lo largo del tiempo',
          name_pt: 'Mudança na extensão dos ecossistemas relacionados com a água ao longo do tempo',
          name_ko: '시간 경과에 따른 물 관련 생태계 범위의 변화',
          name_ar: 'التغير في مدى النظم الإيكولوجية المتعلقة بالمياه مع مرور الوقت'
        }
      ]
    }
  ];

  filteredTargets = [...this.targets];
  
  constructor(private router: Router) { }

  ngOnInit() {
    $(".header_active").removeClass("header_active");
    $(".resource-click").addClass("header_active");
    
    // Initialize language based on current URL
    this.lang = GlobalVariables.findTranslationOptionsIndex(window);
  }

  // Helper method to get translated text
  getTranslation(key: string): string {
    return this.translations[key][this.lang] || this.translations[key][1];
  }

  searchResources() {
    if (!this.searchText || this.searchText.trim() === '') {
      this.filteredTargets = [...this.targets];
      return;
    }

    const searchLower = this.searchText.toLowerCase();
    const results = [];
    
    for (const target of this.targets) {
      const targetMatches = target.name.toLowerCase().includes(searchLower) || 
                           target.id.toLowerCase().includes(searchLower);
      
      const matchingIndicators = target.indicators.filter(indicator =>
        indicator.name.toLowerCase().includes(searchLower) ||
        indicator.id.toLowerCase().includes(searchLower)
      );

      if (targetMatches || matchingIndicators.length > 0) {
        results.push({
          ...target,
          indicators: matchingIndicators.length > 0 ? matchingIndicators : target.indicators
        });
      }
    }
    
    this.filteredTargets = results;
  }

  clearSearch() {
    this.searchText = '';
    this.filteredTargets = [...this.targets];
  }
  
  // Helper method to get target name based on language
  getTargetName(target: any): string {
    const langMap = {
      1: 'name',
      2: 'name_fr',
      3: 'name_es',
      4: 'name_pt',
      5: 'name_ko',
      6: 'name_ar'
    };
    return target[langMap[this.lang]] || target.name;
  }
  
  // Helper method to get indicator name based on language
  getIndicatorName(indicator: any): string {
    const langMap = {
      1: 'name',
      2: 'name_fr',
      3: 'name_es',
      4: 'name_pt',
      5: 'name_ko',
      6: 'name_ar'
    };
    return indicator[langMap[this.lang]] || indicator.name;
  }
}
