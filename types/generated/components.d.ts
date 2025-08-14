import type { Schema, Struct } from '@strapi/strapi';

export interface AwardsAwards extends Struct.ComponentSchema {
  collectionName: 'components_awards_awards';
  info: {
    displayName: 'awards';
    icon: 'database';
  };
  attributes: {
    level: Schema.Attribute.String;
    prize: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface EducationEducation extends Struct.ComponentSchema {
  collectionName: 'components_education_educations';
  info: {
    displayName: 'education';
    icon: 'file';
  };
  attributes: {
    awards: Schema.Attribute.Component<'awards.awards', true>;
    degree: Schema.Attribute.String;
    endDate: Schema.Attribute.String;
    major: Schema.Attribute.String;
    startDate: Schema.Attribute.String;
    universityName: Schema.Attribute.String;
  };
}

export interface ExperienceExperience extends Struct.ComponentSchema {
  collectionName: 'components_experience_experiences';
  info: {
    displayName: 'experience';
    icon: 'calendar';
  };
  attributes: {
    companyName: Schema.Attribute.String;
    currentlyWorking: Schema.Attribute.Boolean;
    details: Schema.Attribute.RichText;
    endDate: Schema.Attribute.String;
    startDate: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ModulesModules extends Struct.ComponentSchema {
  collectionName: 'components_modules_modules';
  info: {
    displayName: 'modules';
    icon: 'chartPie';
  };
  attributes: {
    order: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface OptionsOptions extends Struct.ComponentSchema {
  collectionName: 'components_options_options';
  info: {
    displayName: 'options';
    icon: 'hashtag';
  };
  attributes: {
    baseFontSize: Schema.Attribute.Integer;
    fontFamily: Schema.Attribute.String;
    lineHeight: Schema.Attribute.Decimal;
    padding: Schema.Attribute.Integer;
    SubTitleFontSize: Schema.Attribute.Integer;
    TitleFontSize: Schema.Attribute.Integer;
  };
}

export interface ProjectExperienceProjectExperience
  extends Struct.ComponentSchema {
  collectionName: 'components_project_experience_project_experiences';
  info: {
    displayName: 'projectExperience';
    icon: 'cloud';
  };
  attributes: {
    details: Schema.Attribute.RichText;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SkillsSkills extends Struct.ComponentSchema {
  collectionName: 'components_skills_skills';
  info: {
    displayName: 'skills';
    icon: 'feather';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'awards.awards': AwardsAwards;
      'education.education': EducationEducation;
      'experience.experience': ExperienceExperience;
      'modules.modules': ModulesModules;
      'options.options': OptionsOptions;
      'project-experience.project-experience': ProjectExperienceProjectExperience;
      'skills.skills': SkillsSkills;
    }
  }
}
