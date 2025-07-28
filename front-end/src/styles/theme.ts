import EnerokartSiderbarCollapsedIcon from '../assets/EnerocartIcon.jpg'
import EnerokartSiderbarExpandedIcon from '../assets/Top1.png'
import GridSiderbarCollapsedIcon from '../assets/GridIcon.png'
import GridSiderbarExpandedIcon from '../assets/Top.png'
import VikiSiderbarExpandedIcon from '../assets/Powered_by_viki.png'
import VikiSiderbarCollapsedIcon from '../assets/viki_collapsed.png'

import OptimaExpandIcon from "../assets/icons/optima.png"

export const themes = {
  name: "Grid",
  description: 'Grid ',
  author: 'Grid',
  keywords: 'Grid, app, dynamic, favicon, metadata',
  'og:title': 'Grid',
  'og:description': 'Grid Own Scale Succeed',
  icon: "/src/assets/top1.png",
  light: {
    fontFamily: 'Dinot, sans-serif',
    colors: {
      primary: '#8B0000',
      background: '#F2F2F2',
      card: '#808080',
      text: '#1C1C1E',
      border: '#808080',
    },
  },
  dark: {
    fontFamily: 'Dinot, sans-serif',
    colors: {
      primary: '#8B0000',
      background: '#FFFFFF',
      card: '#808080',
      text: '#000000',
      border: '#808080',
    },
  },
  vikram: {
    fontFamily: 'Dinot, sans-serif',
    colors: {
      primary: '#8B0000',
      background: '#000000',
      card: '#808080',
      text: '#FFFFFF',
      border: '#808080',
    },
  },
  enerokart: {
    name:'Enerokart',
    author: 'Enerokart',
    icon:'/src/assets/EnerocartIcon.jpg',
    keywords: 'Enerokart, app, dynamic, favicon, metadata',
    fontFamily: 'Poppins, sans-serif',
    heading:'Not a Distributor Yet ?',
    description:'Join the Vikram Solar Network',
    colors: {
      primary: '#FFFFFF',
      headingText:'#3D475C',
      background: '#00A000',
      background2:'#00A001',
      secondaryBackground: '#FAFAFA',
      card: '#141414',
      danger: '#CB2B2B',
      info: "orange",
      text: '#1F2026',
      text2: '#FFFFFF',
      border: '#9499A1',
      lightBorder: '#E6E6E6',
      headerText: '#3D475C',
      subText: '#667085',
      mainBackground: '#F5F5F5',
      instructionText: '#1F77EC'
    },
    buttons: {
      primary: {
        background: '#00A000',
        color: "#ffffff",
      },
      secondary: {
        background: 'fff',
      },

    },

    statusColors: {
      Pending: { background: '#F8C2C3', text: '#A90000' },
      Processing: { background: '#FFFCAC', text: '#B0A530' },
      booking_confirmed: { background: '#DEFFDC', text: '#4B9B4A' },
      Dispatched: { background: '#CEE4F9', text: '#357AA3' },
      Delivered: { background: '#D4EDD8', text: '#558C4A' },
      Cancelled: { background: '#F9D2DA', text: '#A54850' },
      "In Progress": { background: '#FFFCAC', text: '#B0A530' },
      Closed: { background: '#D4EDD8', text: '#558C4A' },
      Open: { background: '#F9D2DA', text: '#A54850' },
      Assigned: { background: "#FFFCAC", text: "#969B00" },
      Accepted: { background: "#CEE4F9", text: "#427CA7" },
      Declined: { background: "#FFCCC5", text: "#E87030" },
      Won: { background: "#DEFFDC", text: "#368B31" },
      Lost: { background: "#DBDBDB", text: "#8E8D8D" },
    },
    tagBgs:[
      '#BC8A03',
      '#5D7BA9',
      '#429EA0',
      '#92B643',
      '#D8770E',
      '#BC8A03',
      '#BC8A03'
    ],
    locationColors: [
       "#83D890",
       "#71C4DF",
       "#FFDB73",
       "#FACA3F"
    ],
    Icons: {
      sider: {
        siderCollapsedIcon: EnerokartSiderbarCollapsedIcon,
        siderExpandedIcon: EnerokartSiderbarExpandedIcon
      },
      footer: {
        collapsedFooterIcon: GridSiderbarCollapsedIcon,
        expandedFooterIcon: GridSiderbarExpandedIcon
      }
    },

  },

    tracer: { 
    name:'optima',
    author: 'tracer',
    icon:'/src/assets/tracer-logo.jpg',
    keywords: 'Tracer, app, dynamic, favicon, metadata',
    fontFamily: 'Poppins, sans-serif',
    heading:'Not a Distributor Yet ?',
    description:'Join the Vikram Solar Network',
    colors: {
      primary: '#FFFFFF',
      headingText:'#3D475C',
      background: '#0973BA',
      background2:'#065a94',
      secondaryBackground: '#FAFAFA',
      card: '#141414',
      danger: '#CB2B2B',
      info: "orange",
      text: '#1F2026',
      text2: '#FFFFFF',
      border: '#9499A1',
      lightBorder: '#E6E6E6',
      headerText: '#3D475C',
      subText: '#667085',
      mainBackground: '#F5F5F5',
      instructionText: '#1F77EC'
    },
    buttons: {
      primary: {
        background: '#00A000',
        color: "#ffffff",
      },
      secondary: {
        background: 'fff',
      },

    },

    statusColors: {
      Pending: { background: '#F8C2C3', text: '#A90000' },
      Processing: { background: '#FFFCAC', text: '#B0A530' },
      booking_confirmed: { background: '#DEFFDC', text: '#4B9B4A' },
      Dispatched: { background: '#CEE4F9', text: '#357AA3' },
      Delivered: { background: '#D4EDD8', text: '#558C4A' },
      Cancelled: { background: '#F9D2DA', text: '#A54850' },
      "In Progress": { background: '#FFFCAC', text: '#B0A530' },
      Closed: { background: '#D4EDD8', text: '#558C4A' },
      Open: { background: '#F9D2DA', text: '#A54850' },
      Assigned: { background: "#FFFCAC", text: "#969B00" },
      Accepted: { background: "#CEE4F9", text: "#427CA7" },
      Declined: { background: "#FFCCC5", text: "#E87030" },
      Won: { background: "#DEFFDC", text: "#368B31" },
      Lost: { background: "#DBDBDB", text: "#8E8D8D" },
    },
    tagBgs:[
      '#BC8A03',
      '#5D7BA9',
      '#429EA0',
      '#92B643',
      '#D8770E',
      '#BC8A03',
      '#BC8A03'
    ],
    locationColors: [
       "#83D890",
       "#71C4DF",
       "#FFDB73",
       "#FACA3F"
    ],
    Icons: {
      sider: {
        siderCollapsedIcon: EnerokartSiderbarCollapsedIcon,
        siderExpandedIcon: OptimaExpandIcon
      },
      footer: {
        collapsedFooterIcon: GridSiderbarCollapsedIcon,
        expandedFooterIcon: GridSiderbarExpandedIcon
      }
    },

  },
grid: {
  name: "Grid",
  author: 'Grid',
  keywords: 'Grid, app, dynamic, favicon, metadata',
  'og:title': 'Grid',
  'og:description': 'Grid Own Scale Succeed',
  icon:'/src/assets/GridIcon.png',
  fontFamily: 'Poppins, sans-serif',
  heading:'Join Your Global Distributor',
  description: 'Network',
    colors: {
    primary: '#FFFFFF',
    background: '#0785F2',
    card: '#141414',
    danger: '#CB2B2B',
    info: "orange",
    text: '#1F2026',
    text2: '#FFFFFF',
    border: '#9499A1',
    lightBorder: '#E6E6E6',
    headerText: '#3D475C',
    subText: '#667085',
    mainBackground: '#F5F5F5',
    secondaryBackground: '#FAFAFA',
    instructionText: '#1F77EC',
    },
  buttons: {
    primary: {
      background: '#00A000',
      color: "#ffffff",
      },
    secondary: {
      background: 'fff',
      },

    },
    statusColors: {
      Pending: { background: '#E0D5A8', text: '#7F6D1F' },
      Processing: { background: '#FFFCAC', text: '#B0A530' },
      booking_confirmed: { background: '#DEFFDC', text: '#4B9B4A' },
      Dispatched: { background: '#CEE4F9', text: '#357AA3' },
      Delivered: { background: '#D4EDD8', text: '#558C4A' },
      Cancelled: { background: '#F9D2DA', text: '#A54850' },
      "In Progress": { background: '#FFFCAC', text: '#B0A530' },
      Closed: { background: '#D4EDD8', text: '#558C4A' },
      Open: { background: '#F9D2DA', text: '#A54850' },
      Assigned: { background: "#FFFCAC", text: "#969B00" },
      Accepted: { background: "#CEE4F9", text: "#427CA7" },
      Declined: { background: "#FFCCC5", text: "#E87030" },
      Won: { background: "#DEFFDC", text: "#368B31" },
      Lost: { background: "#DBDBDB", text: "#8E8D8D" },
    },
    tagColors:{
     Monofacial:{
      background:'#9BD7FF',border:'#1299F2',
      selectedBackground:'#59A4D5'
     },
     Bifacial:{
      background:'#DAF0A9',border:'#BFDE79',
      selectedBackground:'#92B643'
     },
     DCR:{
      background:'#ADCDFD',border:'#A0C2F7',
      selectedBackground:'#1C3F75'
     },
     NonDCR:{
      background:'#E4EEFF',border:'#B6CDF5',
      selectedBackground:'#5D7BA9'
     }
    },
    tagBgs:[
      '#BC8A03',
      '#5D7BA9',
      '#429EA0',
      '#92B643',
      '#D8770E',
      '#BC8A03',
      '#BC8A03'
    ],
    locationColors: [
      "#ABCBFF",
      "#A9DCFF",
      "#71C4DF",
      "#86CEFF"
   ],
    Icons: {
      sider: {
        siderCollapsedIcon: GridSiderbarCollapsedIcon,
        siderExpandedIcon: GridSiderbarExpandedIcon
      },
      footer: {
        collapsedFooterIcon: VikiSiderbarCollapsedIcon,
        expandedFooterIcon: VikiSiderbarExpandedIcon
      }
    },
  },

enerokart1: {
  fontFamily: 'Roboto, sans-serif',
    colors: {
    primary: '#FFFFFF',
      background: '#0785F2',
      secondaryBackground: '#FAFAFA',
      card: '#141414',
      danger: '#CB2B2B',
      info: "orange",
      text: '#1F2026',
      text2: '#FFFFFF',
      border: '#9499A1',
      lightBorder: '#E6E6E6',
      headerText: '#3D475C',
      subText: '#667085',
      mainBackground: '#F5F5F5',
      blue: '#1F77EC'
  },
  buttons: {
    primary: {
      background: '#00A000',
        color: "#ffffff",
      },
    secondary: {
      background: 'fff',
        blueText: '#1177FF',
          blackText: '#000',

      },

  },
  statusColors: {
    Pending: { background: '#E0D5A8', text: '#7F6D1F' },
    Processing: { background: '#FFFCAC', text: '#B0A530' },
    booking_confirmed: { background: '#DEFFDC', text: '#4B9B4A' },
    Dispatched: { background: '#CEE4F9', text: '#357AA3' },
    Delivered: { background: '#D4EDD8', text: '#558C4A' },
    Cancelled: { background: '#F9D2DA', text: '#A54850' },
    "In Progress": { background: '#FFFCAC', text: '#B0A530' },
    Closed: { background: '#D4EDD8', text: '#558C4A' },
    Open: { background: '#F9D2DA', text: '#A54850' },
    Assigned: { background: "#83D890", text: "#138012" },
    Accepted: { background: "#6CDAFE", text: "#0C6886" },
    Declined: { background: "#FFCCC5", text: "#E87030" },
    Won: { background: "#E8BADE", text: "#C146A7" },
    Lost: { background: "#DBDBDB", text: "#8E8D8D" },
  },
  tagColors: {
    MonoFacial: {
      background: '#9BD7FF', border: '#1299F2',
        selectedBackground: '#59A4D5'
    },
    BiFacial: {
      background: '#DAF0A9', border: '#BFDE79',
        selectedBackground: '#92B643'
    },
    DCR: {
      background: '#ADCDFD', border: '#A0C2F7',
        selectedBackground: '#1C3F75'
    },
    "Non-DCR": {
      background: '#E4EEFF', border: '#B6CDF5',
        selectedBackground: '#5D7BA9'
    }
  }
}
,
  
}

