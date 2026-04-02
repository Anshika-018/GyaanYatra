import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
//import Icon from 'react-native-vector-icons/MaterialIcons';

const ChapterSelection = ({ navigation, route }) => {
  const normalizeSubjectName = (subject) => {
    const subjectMap = {
      'MATHS': 'Mathematics',
      'SCIENCE': 'Science', 
      'S.S.T': 'Social Science',
      'HINDI': 'Hindi',
      'ENGLISH': 'English',
      'BIOLOGY': 'Biology',
      'CHEMISTRY':'Chemistry',
      'PHYSICS':'Physics',
      'HISTORY':'History',
      'GEOGRAPHY':'Geography',
      'CIVICS':'Civics',
      'ECONOMICS':'Economics'


    };
    return subjectMap[subject] || subject;
  };
  // FIXED: Handle undefined route params with proper defaults
  const rawSubject = route?.params?.subject || 'Mathematics';
  const selectedSubject = normalizeSubjectName(rawSubject); // Use the normalized name
  const selectedClass = route?.params?.selectedClass || 6;
  
  console.log('ChapterSelection - Raw subject:', rawSubject);
  console.log('ChapterSelection - Normalized subject:', selectedSubject);

  // UPDATED: Real NCERT chapter names for each subject and class
  const getChaptersForSubject = (subject, classNumber) => {
    const chaptersData = {
      6: {
        'Mathematics': [
          'Knowing Our Numbers',
          'Whole Numbers', 
          'Playing with Numbers',
          'Basic Geometrical Ideas',
          'Understanding Elementary Shapes',
          'Integers',
          'Fractions',
          'Decimals',
          'Data Handling',
          'Mensuration',
          'Algebra',
          'Ratio and Proportion',
          'Symmetry',
          'Practical Geometry'
        ],
        'Science': [
          'Food: Where Does it Come From?',
          'Components of Food',
          'Fibre to Fabric',
          'Sorting Materials into Groups',
          'Separation of Substances',
          'Changes Around Us',
          'Getting to Know Plants',
          'Body Movements',
          'The Living Organisms',
          'Motion and Measurement',
          'Light, Shadows and Reflections',
          'Electricity and Circuits',
          'Fun with Magnets',
          'Water',
          'Air Around Us',
          'Garbage In, Garbage Out'
        ],
        'Social Science': [
          'What, Where, How and When?',
          'From Hunting-Gathering to Growing Food',
          'In the Earliest Cities',
          'What Books and Burials Tell Us',
          'Kingdoms, Kings and Early Republic',
          'New Questions and Ideas',
          'Ashoka, The Emperor Who Gave Up War',
          'Vital Villages, Thriving Towns',
          'Traders, Kings and Pilgrims',
          'New Empires and Kingdoms'
        ],
        'Hindi': [
          'वह चिड़िया जो',
          'बचपन',
          'नादान दोस्त',
          'चाँद से थोड़ी सी गप्पें',
          'अक्षरों का महत्व',
          'पार नज़र के',
          'साथी हाथ बढ़ाना',
          'ऐसे ऐसे',
          'टिकट अलबम',
          'झांसी की रानी',
          'जो वीर तुम्हारे थे',
          'संसार पुस्तक है'
        ],
        'English': [
          'A Tale of Two Birds',
          'The Friendly Mongoose',
          'The Shepherd\'s Treasure',
          'The Old-Clock Shop',
          'Tansen',
          'The Monkey and the Crocodile',
          'The Wonder Called Sleep',
          'A Pact with the Sun',
          'What Happened to the Reptiles',
          'A Strange Wrestling Match'
        ]
      },
      7: {
        'Mathematics': [
          'Integers',
          'Fractions and Decimals',
          'Data Handling',
          'Simple Equations',
          'Lines and Angles',
          'The Triangle and its Properties',
          'Congruence of Triangles',
          'Comparing Quantities',
          'Rational Numbers',
          'Practical Geometry',
          'Perimeter and Area',
          'Algebraic Expressions',
          'Exponents and Powers',
          'Symmetry',
          'Visualising Solid Shapes'
        ],
        'Science': [
          'Nutrition in Plants',
          'Nutrition in Animals',
          'Fibre to Fabric',
          'Heat',
          'Acids, Bases and Salts',
          'Physical and Chemical Changes',
          'Weather, Climate and Adaptations',
          'Winds, Storms and Cyclones',
          'Soil',
          'Respiration in Organisms',
          'Transportation in Animals and Plants',
          'Reproduction in Plants',
          'Motion and Time',
          'Electric Current and its Effects',
          'Light',
          'Water: A Precious Resource',
          'Forests: Our Lifeline',
          'Wastewater Story'
        ],
        'Social Science': [
          'Tracing Changes Through a Thousand Years',
          'New Kings and Kingdoms',
          'The Delhi Sultans',
          'The Mughal Empire',
          'Rulers and Buildings',
          'Towns, Traders and Craftspersons',
          'Tribes, Nomads and Settled Communities',
          'Devotional Paths to the Divine',
          'The Making of Regional Cultures',
          'Eighteenth-Century Political Formations',
          'Environment',
          'Inside Our Earth',
          'Our Changing Earth',
          'Air',
          'Water',
          'Natural Vegetation and Wildlife',
          'Human Environment',
          'Life in the Temperate Grasslands',
          'Life in the Deserts',
          'On Equality'
        ],
        'Hindi': [
          'हम पंछी उन्मुक्त गगन के',
          'दादी माँ',
          'हिमालय की बेटियाँ',
          'कठपुतली',
          'मिठाईवाला',
          'रक्त और हमारा शरीर',
          'पापा खो गए',
          'शाम एक किसान',
          'चिड़िया की बच्ची',
          'अपूर्व अनुभव',
          'रहीम के दोहे',
          'कंचा',
          'एक तिनका',
          'खुशबू रचते हैं हाथ',
          'हम सब एक',
          'गुब्बारे का चमत्कार',
          'मैं हूं रोबोट',
          'सिपाही की माँ',
          'अभिनय आश्रम',
          'पानी की कहानी'
        ],
        'English': [
          'Three Questions',
          'A Gift of Chappals',
          'Gopal and the Hilsa Fish',
          'The Ashes That Made Trees Bloom',
          'Quality',
          'Expert Detectives',
          'The Invention of Vita-Wonk',
          'Fire: Friend and Foe',
          'A Bicycle in Good Repair',
          'The Story of Cricket'
        ]
      },
      8: {
        'Mathematics': [
          'Rational Numbers',
          'Linear Equations in One Variable',
          'Understanding Quadrilaterals',
          'Practical Geometry',
          'Data Handling',
          'Squares and Square Roots',
          'Cubes and Cube Roots',
          'Comparing Quantities',
          'Algebraic Expressions and Identities',
          'Visualising Solid Shapes',
          'Mensuration',
          'Exponents and Powers',
          'Direct and Inverse Proportions',
          'Factorisation',
          'Introduction to Graphs',
          'Playing with Numbers'
        ],
        'Science': [
          'Crop Production and Management',
          'Microorganisms: Friend and Foe',
          'Synthetic Fibres and Plastics',
          'Materials: Metals and Non-Metals',
          'Coal and Petroleum',
          'Combustion and Flame',
          'Conservation of Plants and Animals',
          'Cell — Structure and Functions',
          'Reproduction in Animals',
          'Reaching the Age of Adolescence',
          'Force and Pressure',
          'Friction',
          'Sound',
          'Chemical Effects of Electric Current',
          'Some Natural Phenomena',
          'Light',
          'Stars and the Solar System',
          'Pollution of Air and Water'
        ],
        'Social Science': [
          'How, When and Where',
          'From Trade to Territory',
          'Ruling the Countryside',
          'Tribals, Dikus and the Vision of a Golden Age',
          'When People Rebel',
          'Weavers, Iron Smelters and Factory Owners',
          'Civilising the "Native", Educating the Nation',
          'Women, Caste and Reform',
          'The Making of the National Movement',
          'India After Independence',
          'Resources',
          'Land, Soil, Water, Natural Vegetation and Wildlife Resources',
          'Mineral and Power Resources',
          'Agriculture',
          'Industries',
          'Human Resources',
          'The Indian Constitution',
          'Understanding Secularism',
          'Why do we need a Parliament?',
          'Understanding Laws',
          'Judiciary',
          'Understanding Our Criminal Justice System',
          'Understanding Marginalisation'
        ],
        'Hindi': [
          'ध्वनि',
          'लाख की चूड़ियाँ',
          'बस की यात्रा',
          'दीवानों की हस्ती',
          'चित्रकारी में स्थान',
          'भगवान के डाकिए',
          'क्या निराश हुआ जाए',
          'यह सबसे कठिन समय नहीं',
          'कबीर की साखियाँ',
          'कामचोर',
          'जब सिनेमा ने बोलना सीखा',
          'सुदामा चरित',
          'जहाँ पहिया है',
          'अकबरी लोटा',
          'सूर के पद',
          'पानी की कहानी',
          'बाज और साँप',
          'टोपी शुक्ला'
        ],
        'English': [
          'The Best Christmas Present in the World',
          'The Tsunami',
          'Glimpses of the Past',
          'Bepin Choudhury\'s Lapse of Memory',
          'The Summit Within',
          'This is Jody\'s Fawn',
          'A Visit to Cambridge',
          'A Short Monsoon Diary',
          'The Great Stone Face–I',
          'The Great Stone Face–II'
        ]
      },
      9: {
      'Mathematics': [
        'Number Systems',
        'Polynomials',
        'Coordinate Geometry',
        'Linear Equations in Two Variables',
        'Introduction to Euclid\'s Geometry',
        'Lines and Angles',
        'Triangles',
        'Quadrilaterals',
        'Areas of Parallelograms and Triangles',
        'Circles',
        'Constructions',
        'Heron\'s Formula',
        'Surface Areas and Volumes',
        'Statistics',
        'Probability'
      ],
      'Physics': [
        'Motion',
        'Force and Laws of Motion',
        'Gravitation',
        'Work and Energy',
        'Sound'
      ],
      'Chemistry': [
        'Matter in Our Surroundings',
        'Is Matter Around Us Pure?',
        'Atoms and Molecules',
        'Structure of the Atom'
      ],
      'Biology': [
        'The Fundamental Unit of Life',
        'Tissues',
        'Diversity in Living Organisms',
        'Why Do We Fall Ill?',
        'Natural Resources',
        'Improvement in Food Resources'
      ],
      'History': [
        'The French Revolution',
        'Socialism in Europe and the Russian Revolution',
        'Nazism and the Rise of Hitler',
        'Forest Society and Colonialism',
        'Pastoralists in the Modern World'
      ],
      'Geography': [
        'India - Size and Location',
        'Physical Features of India',
        'Drainage',
        'Climate',
        'Natural Vegetation and Wild Life',
        'Population'
      ],
      'Civics': [
        'Democracy in the Contemporary World',
        'What is Democracy? Why Democracy?',
        'Constitutional Design',
        'Electoral Politics',
        'Working of Institutions',
        'Democratic Rights'
      ],
      'Economics': [
        'The Story of Village Palampur',
        'People as Resource',
        'Poverty as a Challenge',
        'Food Security in India'
      ],
      'Hindi': [
        'दो बैलों की कथा',
        'ल्हासा की ओर',
        'उपभोक्तावाद की संस्कृति',
        'साँवले सपनों की याद',
        'नाना साहब की पुत्री देवी मैना को भस्म कर दिया गया',
        'प्रेमचंद के फटे जूते',
        'मेरे बचपन के दिन',
        'एक कुत्ता और एक मैना',
        'गिल्लू',
        'रैदास के पद',
        'रहीम के दोहे',
        'आदमी नामा',
        'एक फूल की चाह',
        'गीत अगीत',
        'अग्नि पथ',
        'नए इलाके में खुशबू रचते हैं हाथ',
        'कैदी और कोकिला'
      ],
      'English': [
        'The Fun They Had',
        'The Sound of Music',
        'The Little Girl',
        'A Truly Beautiful Mind',
        'The Snake and the Mirror',
        'My Childhood',
        'Packing',
        'Reach for the Top',
        'The Bond of Love',
        'Kathmandu',
        'If I Were You'
      ]
    },
    
    10: {
      'Mathematics': [
        'Real Numbers',
        'Polynomials',
        'Pair of Linear Equations in Two Variables',
        'Quadratic Equations',
        'Arithmetic Progressions',
        'Triangles',
        'Coordinate Geometry',
        'Introduction to Trigonometry',
        'Some Applications of Trigonometry',
        'Circles',
        'Constructions',
        'Areas Related to Circles',
        'Surface Areas and Volumes',
        'Statistics',
        'Probability'
      ],
      'Physics': [
        'Light – Reflection and Refraction',
        'The Human Eye and Colourful World',
        'Electricity',
        'Magnetic Effects of Electric Current',
        'Sources of Energy'
      ],
      'Chemistry': [
        'Chemical Reactions and Equations',
        'Acids, Bases and Salts',
        'Metals and Non-metals',
        'Carbon and its Compounds',
        'Periodic Classification of Elements'
      ],
      'Biology': [
        'Life Processes',
        'Control and Coordination',
        'How do Organisms Reproduce?',
        'Heredity and Evolution',
        'Our Environment',
        'Management of Natural Resources'
      ],
      'History': [
        'The Rise of Nationalism in Europe',
        'Nationalism in India',
        'The Making of a Global World',
        'The Age of Industrialisation',
        'Print Culture and the Modern World'
      ],
      'Geography': [
        'Resources and Development',
        'Forest and Wildlife Resources',
        'Water Resources',
        'Agriculture',
        'Minerals and Energy Resources',
        'Manufacturing Industries',
        'Lifelines of National Economy'
      ],
      'Civics': [
        'Power Sharing',
        'Federalism',
        'Democracy and Diversity',
        'Gender, Religion and Caste',
        'Popular Struggles and Movements',
        'Political Parties',
        'Outcomes of Democracy',
        'Challenges to Democracy'
      ],
      'Economics': [
        'Development',
        'Sectors of the Indian Economy',
        'Money and Credit',
        'Globalisation and the Indian Economy',
        'Consumer Rights'
      ],
      'Hindi': [
        'सूरदास के पद',
        'राम-लक्ष्मण-परशुराम संवाद',
        'सवैया और कवित्त',
        'आत्मकथ्य',
        'उत्साह और अट नहीं रही है',
        'यह दंतुरहित मुस्कान और फसल',
        'छाया मत छूना',
        'कन्यादान',
        'संगतकार',
        'नेताजी का चश्मा',
        'बालगोबिन भगत',
        'लखनवी अंदाज',
        'मानवीय करुणा की दिव्य चमक',
        'एक कहानी यह भी',
        'स्त्री शिक्षा के विरोधी कुतर्कों का खंडन',
        'नौबतखाने में इबादत',
        'संस्कृति'
      ],
      'English': [
        'A Letter to God',
        'Nelson Mandela: Long Walk to Freedom',
        'Two Stories about Flying',
        'From the Diary of Anne Frank',
        'Glimpses of India',
        'Mijbil the Otter',
        'Madam Rides the Bus',
        'The Sermon at Benares',
        'The Proposal',
        'A Triumph of Surgery',
        'The Thief\'s Story',
        'The Midnight Visitor',
        'A Question of Trust',
        'Footprints without Feet',
        'The Making of a Scientist',
        'The Necklace',
        'Bholi',
        'The Book That Saved the Earth'
      ]
    }
  };

    const chapters = chaptersData[classNumber]?.[subject] || [
      'Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5'
    ];
    
    console.log('Found chapters:', chapters);
    return chapters;
  };

  // UPDATED: Get real chapter names instead of generic ones
  const chapters = getChaptersForSubject(selectedSubject, selectedClass);

  const handleBackPress = () => {
    console.log('Back to subject selection');
    try {
      if (navigation && navigation.canGoBack && navigation.canGoBack()) {
        navigation.goBack();
      } else {
        console.log('Cannot go back - navigating to fallback screen');
        // Add fallback navigation if needed
        // navigation.navigate('SubjectSelection');
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  const handleChapterPress = (chapterIndex, chapterName) => {
    console.log(`Opening chapter: ${chapterName} (Index: ${chapterIndex})`);
    try {
      // Navigate to chapter content
      navigation.navigate('ChapterContent', { 
        selectedSubject,
        selectedClass,
        chapterIndex: chapterIndex + 1, // Pass 1-based index
        chapterName 
      });
    } catch (error) {
      console.error('Chapter navigation error:', error);
    }
  };

  // ADDED: Debug render to check if component is working
  console.log('ChapterSelection rendering with:', { selectedSubject, selectedClass, chaptersCount: chapters.length });

  return (
    <ImageBackground
      source={require('./gyanyatra.jpg')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor="transparent" translucent barStyle="light-content" />
        
        {/* FIXED: Back Button with proper navigation */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBackPress}
          activeOpacity={0.7}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>

        {/* Main Content */}
        <View style={styles.content}>
          {/* UPDATED: Title with subject and class info */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{selectedSubject ? selectedSubject.toUpperCase() : 'CHAPTERS'}</Text>
            <Text style={styles.classTitle}>Class {selectedClass} - CHAPTERS</Text>
          </View>

          {/* DEBUG: Show current state */}
          <Text style={styles.debugText}>
            Subject: {selectedSubject} | Class: {selectedClass} | Chapters: {chapters.length}
          </Text>

          {/* ENHANCED: Chapter List in ScrollView with real names */}
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.chaptersContainer}
            showsVerticalScrollIndicator={false}
          >
            {chapters.length > 0 ? (
              chapters.map((chapterName, index) => (
                <TouchableOpacity
                  key={`${chapterName}-${index}`}
                  style={styles.chapterButton}
                  onPress={() => handleChapterPress(index, chapterName)}
                  activeOpacity={0.8}
                >
                  <View style={styles.chapterContent}>
                    <Text style={styles.chapterNumber}>Chapter {index + 1}</Text>
                    <Text style={styles.chapterText}>{chapterName}</Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.noChaptersContainer}>
                <Text style={styles.noChaptersText}>No chapters found</Text>
                <Text style={styles.noChaptersSubtext}>
                  Subject: {selectedSubject} | Class: {selectedClass}
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(94, 87, 87, 0.2)',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    lineHeight: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 100,
  },
  titleContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    marginBottom: 20,
    marginTop:28,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    fontFamily: 'serif',
    letterSpacing: 1,
    marginBottom: 4,
  },
  classTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    fontFamily: 'serif',
    letterSpacing: 0.5,
  },
  debugText: {
    fontSize: 12,
    color: '#fff',
    backgroundColor: 'rgba(99, 147, 133, 0.87)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  chaptersContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  chapterButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    width: '90%',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  chapterContent: {
    alignItems: 'flex-start',
  },
  chapterNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'left',
    fontFamily: 'System',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  chapterText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'left',
    fontFamily: 'System',
    letterSpacing: 0.3,
    lineHeight: 22,
  },
  noChaptersContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noChaptersText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  noChaptersSubtext: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
  },
});

export default ChapterSelection;
