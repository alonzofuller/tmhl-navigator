/**
 * Statewide Texas county directory — TMHL Navigator Phase 9
 * All 254 Texas county names with coverage status.
 * coverageStatus:
 *   "verified"       — county has a dedicated, source-backed TMHL page (Dallas, Harris)
 *   "priority-stub"  — priority profile page exists with partial unverified data (Tarrant)
 *   "stub"           — county name indexed only; no verified contacts or local procedures
 *
 * NEVER invent contacts. All stub counties show "no verified local data" messaging.
 * Official fallback resources are provided for all counties.
 * isPHI: false — no patient data stored or displayed.
 */

export type CountyCoverageStatus = "verified" | "priority-stub" | "stub"

export type TexasRegion =
  | "Panhandle"
  | "South Plains"
  | "Rolling Plains"
  | "West Texas"
  | "Trans-Pecos"
  | "North Texas"
  | "DFW Metroplex"
  | "East Texas"
  | "Piney Woods"
  | "Gulf Coast"
  | "Houston Metro"
  | "Hill Country"
  | "Central Texas"
  | "San Antonio Metro"
  | "South Texas"
  | "Rio Grande Valley"

export interface CountyEntry {
  name: string
  seat: string
  region: TexasRegion
  coverageStatus: CountyCoverageStatus
  path?: string
  notes?: string
}

export const TEXAS_COUNTIES: CountyEntry[] = [
  // A
  { name: "Anderson", seat: "Palestine", region: "East Texas", coverageStatus: "stub" },
  { name: "Andrews", seat: "Andrews", region: "West Texas", coverageStatus: "stub" },
  { name: "Angelina", seat: "Lufkin", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Aransas", seat: "Rockport", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Archer", seat: "Archer City", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Armstrong", seat: "Claude", region: "Panhandle", coverageStatus: "stub" },
  { name: "Atascosa", seat: "Jourdanton", region: "San Antonio Metro", coverageStatus: "stub" },
  { name: "Austin", seat: "Bellville", region: "Gulf Coast", coverageStatus: "stub" },
  // B
  { name: "Bailey", seat: "Muleshoe", region: "South Plains", coverageStatus: "stub" },
  { name: "Bandera", seat: "Bandera", region: "Hill Country", coverageStatus: "stub" },
  { name: "Bastrop", seat: "Bastrop", region: "Central Texas", coverageStatus: "stub" },
  { name: "Baylor", seat: "Seymour", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Bee", seat: "Beeville", region: "South Texas", coverageStatus: "stub" },
  { name: "Bell", seat: "Belton", region: "Central Texas", coverageStatus: "stub" },
  { name: "Bexar", seat: "San Antonio", region: "San Antonio Metro", coverageStatus: "stub", notes: "Major metro; San Antonio MH Authority (SAMHSA/Center for Health Care Services). No verified TMHL profile yet." },
  { name: "Blanco", seat: "Johnson City", region: "Hill Country", coverageStatus: "stub" },
  { name: "Borden", seat: "Gail", region: "South Plains", coverageStatus: "stub" },
  { name: "Bosque", seat: "Meridian", region: "North Texas", coverageStatus: "stub" },
  { name: "Bowie", seat: "Boston", region: "East Texas", coverageStatus: "stub" },
  { name: "Brazoria", seat: "Angleton", region: "Houston Metro", coverageStatus: "stub" },
  { name: "Brazos", seat: "Bryan", region: "Central Texas", coverageStatus: "stub" },
  { name: "Brewster", seat: "Alpine", region: "Trans-Pecos", coverageStatus: "stub" },
  { name: "Briscoe", seat: "Silverton", region: "South Plains", coverageStatus: "stub" },
  { name: "Brooks", seat: "Falfurrias", region: "Rio Grande Valley", coverageStatus: "stub" },
  { name: "Brown", seat: "Brownwood", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Burleson", seat: "Caldwell", region: "Central Texas", coverageStatus: "stub" },
  { name: "Burnet", seat: "Burnet", region: "Hill Country", coverageStatus: "stub" },
  // C
  { name: "Caldwell", seat: "Lockhart", region: "Central Texas", coverageStatus: "stub" },
  { name: "Calhoun", seat: "Port Lavaca", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Callahan", seat: "Baird", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Cameron", seat: "Brownsville", region: "Rio Grande Valley", coverageStatus: "stub" },
  { name: "Camp", seat: "Pittsburg", region: "East Texas", coverageStatus: "stub" },
  { name: "Carson", seat: "Panhandle", region: "Panhandle", coverageStatus: "stub" },
  { name: "Cass", seat: "Linden", region: "East Texas", coverageStatus: "stub" },
  { name: "Castro", seat: "Dimmitt", region: "South Plains", coverageStatus: "stub" },
  { name: "Chambers", seat: "Anahuac", region: "Houston Metro", coverageStatus: "stub" },
  { name: "Cherokee", seat: "Rusk", region: "East Texas", coverageStatus: "stub" },
  { name: "Childress", seat: "Childress", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Clay", seat: "Henrietta", region: "North Texas", coverageStatus: "stub" },
  { name: "Cochran", seat: "Morton", region: "South Plains", coverageStatus: "stub" },
  { name: "Coke", seat: "Robert Lee", region: "West Texas", coverageStatus: "stub" },
  { name: "Coleman", seat: "Coleman", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Collin", seat: "McKinney", region: "DFW Metroplex", coverageStatus: "stub", notes: "Major DFW suburb; mental health services through Collin County MHMR. No verified TMHL profile." },
  { name: "Collingsworth", seat: "Wellington", region: "Panhandle", coverageStatus: "stub" },
  { name: "Colorado", seat: "Columbus", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Comal", seat: "New Braunfels", region: "San Antonio Metro", coverageStatus: "stub" },
  { name: "Comanche", seat: "Comanche", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Concho", seat: "Paint Rock", region: "West Texas", coverageStatus: "stub" },
  { name: "Cooke", seat: "Gainesville", region: "North Texas", coverageStatus: "stub" },
  { name: "Coryell", seat: "Gatesville", region: "Central Texas", coverageStatus: "stub" },
  { name: "Cottle", seat: "Paducah", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Crane", seat: "Crane", region: "West Texas", coverageStatus: "stub" },
  { name: "Crockett", seat: "Ozona", region: "West Texas", coverageStatus: "stub" },
  { name: "Crosby", seat: "Crosbyton", region: "South Plains", coverageStatus: "stub" },
  { name: "Culberson", seat: "Van Horn", region: "Trans-Pecos", coverageStatus: "stub" },
  // D
  { name: "Dallam", seat: "Dalhart", region: "Panhandle", coverageStatus: "stub" },
  { name: "Dallas", seat: "Dallas", region: "DFW Metroplex", coverageStatus: "verified", path: "/dallas", notes: "Full TMHL county profile — courts, SET, crisis, diversion, contacts, local procedures." },
  { name: "Dawson", seat: "Lamesa", region: "South Plains", coverageStatus: "stub" },
  { name: "Deaf Smith", seat: "Hereford", region: "Panhandle", coverageStatus: "stub" },
  { name: "Delta", seat: "Cooper", region: "East Texas", coverageStatus: "stub" },
  { name: "Denton", seat: "Denton", region: "DFW Metroplex", coverageStatus: "stub", notes: "Major DFW suburb. No verified TMHL profile." },
  { name: "DeWitt", seat: "Cuero", region: "South Texas", coverageStatus: "stub" },
  { name: "Dickens", seat: "Dickens", region: "South Plains", coverageStatus: "stub" },
  { name: "Dimmit", seat: "Carrizo Springs", region: "South Texas", coverageStatus: "stub" },
  { name: "Donley", seat: "Clarendon", region: "Panhandle", coverageStatus: "stub" },
  { name: "Duval", seat: "San Diego", region: "South Texas", coverageStatus: "stub" },
  // E
  { name: "Eastland", seat: "Eastland", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Ector", seat: "Odessa", region: "West Texas", coverageStatus: "stub", notes: "Permian Basin; Permian Basin MHMR is the LMHA." },
  { name: "Edwards", seat: "Rocksprings", region: "Hill Country", coverageStatus: "stub" },
  { name: "El Paso", seat: "El Paso", region: "Trans-Pecos", coverageStatus: "stub", notes: "Major metro; Emergence Health Network is LMHA. No verified TMHL profile." },
  { name: "Ellis", seat: "Waxahachie", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Erath", seat: "Stephenville", region: "North Texas", coverageStatus: "stub" },
  // F
  { name: "Falls", seat: "Marlin", region: "Central Texas", coverageStatus: "stub" },
  { name: "Fannin", seat: "Bonham", region: "North Texas", coverageStatus: "stub" },
  { name: "Fayette", seat: "La Grange", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Fisher", seat: "Roby", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Floyd", seat: "Floydada", region: "South Plains", coverageStatus: "stub" },
  { name: "Foard", seat: "Crowell", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Fort Bend", seat: "Richmond", region: "Houston Metro", coverageStatus: "stub" },
  { name: "Franklin", seat: "Mount Vernon", region: "East Texas", coverageStatus: "stub" },
  { name: "Freestone", seat: "Fairfield", region: "East Texas", coverageStatus: "stub" },
  { name: "Frio", seat: "Pearsall", region: "South Texas", coverageStatus: "stub" },
  // G
  { name: "Gaines", seat: "Seminole", region: "South Plains", coverageStatus: "stub" },
  { name: "Galveston", seat: "Galveston", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Garza", seat: "Post", region: "South Plains", coverageStatus: "stub" },
  { name: "Gillespie", seat: "Fredericksburg", region: "Hill Country", coverageStatus: "stub" },
  { name: "Glasscock", seat: "Garden City", region: "West Texas", coverageStatus: "stub" },
  { name: "Goliad", seat: "Goliad", region: "South Texas", coverageStatus: "stub" },
  { name: "Gonzales", seat: "Gonzales", region: "South Texas", coverageStatus: "stub" },
  { name: "Gray", seat: "Pampa", region: "Panhandle", coverageStatus: "stub" },
  { name: "Grayson", seat: "Sherman", region: "North Texas", coverageStatus: "stub" },
  { name: "Gregg", seat: "Longview", region: "East Texas", coverageStatus: "stub" },
  { name: "Grimes", seat: "Anderson", region: "Central Texas", coverageStatus: "stub" },
  { name: "Guadalupe", seat: "Seguin", region: "San Antonio Metro", coverageStatus: "stub" },
  // H
  { name: "Hale", seat: "Plainview", region: "South Plains", coverageStatus: "stub" },
  { name: "Hall", seat: "Memphis", region: "Panhandle", coverageStatus: "stub" },
  { name: "Hamilton", seat: "Hamilton", region: "Central Texas", coverageStatus: "stub" },
  { name: "Hansford", seat: "Spearman", region: "Panhandle", coverageStatus: "stub" },
  { name: "Hardeman", seat: "Quanah", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Hardin", seat: "Kountze", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Harris", seat: "Houston", region: "Houston Metro", coverageStatus: "verified", path: "/harris", notes: "Full TMHL county profile — Probate Court No. 3, HCPC, Harris Center, warrants, hearings, contacts, hospital directory." },
  { name: "Harrison", seat: "Marshall", region: "East Texas", coverageStatus: "stub" },
  { name: "Hartley", seat: "Channing", region: "Panhandle", coverageStatus: "stub" },
  { name: "Haskell", seat: "Haskell", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Hays", seat: "San Marcos", region: "Central Texas", coverageStatus: "stub" },
  { name: "Hemphill", seat: "Canadian", region: "Panhandle", coverageStatus: "stub" },
  { name: "Henderson", seat: "Athens", region: "East Texas", coverageStatus: "stub" },
  { name: "Hidalgo", seat: "Edinburg", region: "Rio Grande Valley", coverageStatus: "stub", notes: "Largest Rio Grande Valley county; Tropical Texas Behavioral Health is LMHA." },
  { name: "Hill", seat: "Hillsboro", region: "North Texas", coverageStatus: "stub" },
  { name: "Hockley", seat: "Levelland", region: "South Plains", coverageStatus: "stub" },
  { name: "Hood", seat: "Granbury", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Hopkins", seat: "Sulphur Springs", region: "East Texas", coverageStatus: "stub" },
  { name: "Houston", seat: "Crockett", region: "East Texas", coverageStatus: "stub" },
  { name: "Howard", seat: "Big Spring", region: "West Texas", coverageStatus: "stub" },
  { name: "Hudspeth", seat: "Sierra Blanca", region: "Trans-Pecos", coverageStatus: "stub" },
  { name: "Hunt", seat: "Greenville", region: "North Texas", coverageStatus: "stub" },
  { name: "Hutchinson", seat: "Stinnett", region: "Panhandle", coverageStatus: "stub" },
  // I
  { name: "Irion", seat: "Mertzon", region: "West Texas", coverageStatus: "stub" },
  // J
  { name: "Jack", seat: "Jacksboro", region: "North Texas", coverageStatus: "stub" },
  { name: "Jackson", seat: "Edna", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Jasper", seat: "Jasper", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Jeff Davis", seat: "Fort Davis", region: "Trans-Pecos", coverageStatus: "stub" },
  { name: "Jefferson", seat: "Beaumont", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Jim Hogg", seat: "Hebbronville", region: "South Texas", coverageStatus: "stub" },
  { name: "Jim Wells", seat: "Alice", region: "South Texas", coverageStatus: "stub" },
  { name: "Johnson", seat: "Cleburne", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Jones", seat: "Anson", region: "Rolling Plains", coverageStatus: "stub" },
  // K
  { name: "Karnes", seat: "Karnes City", region: "South Texas", coverageStatus: "stub" },
  { name: "Kaufman", seat: "Kaufman", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Kendall", seat: "Boerne", region: "San Antonio Metro", coverageStatus: "stub" },
  { name: "Kenedy", seat: "Sarita", region: "South Texas", coverageStatus: "stub" },
  { name: "Kent", seat: "Jayton", region: "South Plains", coverageStatus: "stub" },
  { name: "Kerr", seat: "Kerrville", region: "Hill Country", coverageStatus: "stub" },
  { name: "Kimble", seat: "Junction", region: "Hill Country", coverageStatus: "stub" },
  { name: "King", seat: "Guthrie", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Kinney", seat: "Brackettville", region: "South Texas", coverageStatus: "stub" },
  { name: "Kleberg", seat: "Kingsville", region: "South Texas", coverageStatus: "stub" },
  { name: "Knox", seat: "Benjamin", region: "Rolling Plains", coverageStatus: "stub" },
  // L
  { name: "Lamar", seat: "Paris", region: "East Texas", coverageStatus: "stub" },
  { name: "Lamb", seat: "Littlefield", region: "South Plains", coverageStatus: "stub" },
  { name: "Lampasas", seat: "Lampasas", region: "Central Texas", coverageStatus: "stub" },
  { name: "La Salle", seat: "Cotulla", region: "South Texas", coverageStatus: "stub" },
  { name: "Lavaca", seat: "Hallettsville", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Lee", seat: "Giddings", region: "Central Texas", coverageStatus: "stub" },
  { name: "Leon", seat: "Centerville", region: "East Texas", coverageStatus: "stub" },
  { name: "Liberty", seat: "Liberty", region: "Houston Metro", coverageStatus: "stub" },
  { name: "Limestone", seat: "Groesbeck", region: "Central Texas", coverageStatus: "stub" },
  { name: "Lipscomb", seat: "Lipscomb", region: "Panhandle", coverageStatus: "stub" },
  { name: "Live Oak", seat: "George West", region: "South Texas", coverageStatus: "stub" },
  { name: "Llano", seat: "Llano", region: "Hill Country", coverageStatus: "stub" },
  { name: "Loving", seat: "Mentone", region: "West Texas", coverageStatus: "stub", notes: "Least populous county in Texas." },
  { name: "Lubbock", seat: "Lubbock", region: "South Plains", coverageStatus: "stub", notes: "Major metro; StarCare Specialty Health System is LMHA." },
  { name: "Lynn", seat: "Tahoka", region: "South Plains", coverageStatus: "stub" },
  // M
  { name: "McCulloch", seat: "Brady", region: "West Texas", coverageStatus: "stub" },
  { name: "McLennan", seat: "Waco", region: "Central Texas", coverageStatus: "stub", notes: "Major city; Heart of Texas MHMR is LMHA." },
  { name: "McMullen", seat: "Tilden", region: "South Texas", coverageStatus: "stub" },
  { name: "Madison", seat: "Madisonville", region: "East Texas", coverageStatus: "stub" },
  { name: "Marion", seat: "Jefferson", region: "East Texas", coverageStatus: "stub" },
  { name: "Martin", seat: "Stanton", region: "West Texas", coverageStatus: "stub" },
  { name: "Mason", seat: "Mason", region: "Hill Country", coverageStatus: "stub" },
  { name: "Matagorda", seat: "Bay City", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Maverick", seat: "Eagle Pass", region: "South Texas", coverageStatus: "stub" },
  { name: "Medina", seat: "Hondo", region: "San Antonio Metro", coverageStatus: "stub" },
  { name: "Menard", seat: "Menard", region: "West Texas", coverageStatus: "stub" },
  { name: "Midland", seat: "Midland", region: "West Texas", coverageStatus: "stub", notes: "Permian Basin; Permian Basin MHMR is LMHA." },
  { name: "Milam", seat: "Cameron", region: "Central Texas", coverageStatus: "stub" },
  { name: "Mills", seat: "Goldthwaite", region: "Central Texas", coverageStatus: "stub" },
  { name: "Mitchell", seat: "Colorado City", region: "West Texas", coverageStatus: "stub" },
  { name: "Montague", seat: "Montague", region: "North Texas", coverageStatus: "stub" },
  { name: "Montgomery", seat: "Conroe", region: "Houston Metro", coverageStatus: "stub" },
  { name: "Moore", seat: "Dumas", region: "Panhandle", coverageStatus: "stub" },
  { name: "Morris", seat: "Daingerfield", region: "East Texas", coverageStatus: "stub" },
  { name: "Motley", seat: "Matador", region: "Rolling Plains", coverageStatus: "stub" },
  // N
  { name: "Nacogdoches", seat: "Nacogdoches", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Navarro", seat: "Corsicana", region: "East Texas", coverageStatus: "stub" },
  { name: "Newton", seat: "Newton", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Nolan", seat: "Sweetwater", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Nueces", seat: "Corpus Christi", region: "Gulf Coast", coverageStatus: "stub", notes: "Major metro; Behavioral Health Center of Nueces County is LMHA." },
  // O
  { name: "Ochiltree", seat: "Perryton", region: "Panhandle", coverageStatus: "stub" },
  { name: "Oldham", seat: "Vega", region: "Panhandle", coverageStatus: "stub" },
  { name: "Orange", seat: "Orange", region: "Gulf Coast", coverageStatus: "stub" },
  // P
  { name: "Palo Pinto", seat: "Palo Pinto", region: "North Texas", coverageStatus: "stub" },
  { name: "Panola", seat: "Carthage", region: "East Texas", coverageStatus: "stub" },
  { name: "Parker", seat: "Weatherford", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Parmer", seat: "Farwell", region: "South Plains", coverageStatus: "stub" },
  { name: "Pecos", seat: "Fort Stockton", region: "Trans-Pecos", coverageStatus: "stub" },
  { name: "Polk", seat: "Livingston", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Potter", seat: "Amarillo", region: "Panhandle", coverageStatus: "stub", notes: "Amarillo metro; Texas Panhandle MHMR is LMHA." },
  { name: "Presidio", seat: "Marfa", region: "Trans-Pecos", coverageStatus: "stub" },
  // R
  { name: "Rains", seat: "Emory", region: "East Texas", coverageStatus: "stub" },
  { name: "Randall", seat: "Canyon", region: "Panhandle", coverageStatus: "stub" },
  { name: "Reagan", seat: "Big Lake", region: "West Texas", coverageStatus: "stub" },
  { name: "Real", seat: "Leakey", region: "Hill Country", coverageStatus: "stub" },
  { name: "Red River", seat: "Clarksville", region: "East Texas", coverageStatus: "stub" },
  { name: "Reeves", seat: "Pecos", region: "Trans-Pecos", coverageStatus: "stub" },
  { name: "Refugio", seat: "Refugio", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Roberts", seat: "Miami", region: "Panhandle", coverageStatus: "stub" },
  { name: "Robertson", seat: "Franklin", region: "Central Texas", coverageStatus: "stub" },
  { name: "Rockwall", seat: "Rockwall", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Runnels", seat: "Ballinger", region: "West Texas", coverageStatus: "stub" },
  { name: "Rusk", seat: "Henderson", region: "East Texas", coverageStatus: "stub" },
  // S
  { name: "Sabine", seat: "Hemphill", region: "Piney Woods", coverageStatus: "stub" },
  { name: "San Augustine", seat: "San Augustine", region: "Piney Woods", coverageStatus: "stub" },
  { name: "San Jacinto", seat: "Coldspring", region: "Piney Woods", coverageStatus: "stub" },
  { name: "San Patricio", seat: "Sinton", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "San Saba", seat: "San Saba", region: "Central Texas", coverageStatus: "stub" },
  { name: "Schleicher", seat: "Eldorado", region: "West Texas", coverageStatus: "stub" },
  { name: "Scurry", seat: "Snyder", region: "West Texas", coverageStatus: "stub" },
  { name: "Shackelford", seat: "Albany", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Shelby", seat: "Center", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Sherman", seat: "Stratford", region: "Panhandle", coverageStatus: "stub" },
  { name: "Smith", seat: "Tyler", region: "East Texas", coverageStatus: "stub", notes: "Major East Texas city; Tri-County MHMR serves this area." },
  { name: "Somervell", seat: "Glen Rose", region: "North Texas", coverageStatus: "stub" },
  { name: "Starr", seat: "Rio Grande City", region: "Rio Grande Valley", coverageStatus: "stub" },
  { name: "Stephens", seat: "Breckenridge", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Sterling", seat: "Sterling City", region: "West Texas", coverageStatus: "stub" },
  { name: "Stonewall", seat: "Aspermont", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Sutton", seat: "Sonora", region: "West Texas", coverageStatus: "stub" },
  { name: "Swisher", seat: "Tulia", region: "South Plains", coverageStatus: "stub" },
  // T
  {
    name: "Tarrant",
    seat: "Fort Worth",
    region: "DFW Metroplex",
    coverageStatus: "priority-stub",
    path: "/statewide/tarrant",
    notes: "Priority profile — MHMR of Tarrant County (LMHA), JPS Health Network, Probate Courts, Fort Worth CIT. All data unverified draft.",
  },
  { name: "Taylor", seat: "Abilene", region: "Rolling Plains", coverageStatus: "stub", notes: "Betty Hardwick Center is LMHA for Abilene area." },
  { name: "Terrell", seat: "Sanderson", region: "Trans-Pecos", coverageStatus: "stub" },
  { name: "Terry", seat: "Brownfield", region: "South Plains", coverageStatus: "stub" },
  { name: "Throckmorton", seat: "Throckmorton", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Titus", seat: "Mount Pleasant", region: "East Texas", coverageStatus: "stub" },
  { name: "Tom Green", seat: "San Angelo", region: "West Texas", coverageStatus: "stub", notes: "Shannon Medical Center area; CONCHO Valley MHMR is LMHA." },
  { name: "Travis", seat: "Austin", region: "Central Texas", coverageStatus: "stub", notes: "Major metro/capital; Austin Travis County Integral Care (ATCIC) is LMHA. No verified TMHL profile yet." },
  { name: "Trinity", seat: "Groveton", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Tyler", seat: "Woodville", region: "Piney Woods", coverageStatus: "stub" },
  // U
  { name: "Upshur", seat: "Gilmer", region: "East Texas", coverageStatus: "stub" },
  { name: "Upton", seat: "Rankin", region: "West Texas", coverageStatus: "stub" },
  { name: "Uvalde", seat: "Uvalde", region: "South Texas", coverageStatus: "stub" },
  // V
  { name: "Val Verde", seat: "Del Rio", region: "South Texas", coverageStatus: "stub" },
  { name: "Van Zandt", seat: "Canton", region: "East Texas", coverageStatus: "stub" },
  { name: "Victoria", seat: "Victoria", region: "Gulf Coast", coverageStatus: "stub" },
  // W
  { name: "Walker", seat: "Huntsville", region: "Piney Woods", coverageStatus: "stub" },
  { name: "Waller", seat: "Hempstead", region: "Houston Metro", coverageStatus: "stub" },
  { name: "Ward", seat: "Monahans", region: "West Texas", coverageStatus: "stub" },
  { name: "Washington", seat: "Brenham", region: "Central Texas", coverageStatus: "stub" },
  { name: "Webb", seat: "Laredo", region: "South Texas", coverageStatus: "stub" },
  { name: "Wharton", seat: "Wharton", region: "Gulf Coast", coverageStatus: "stub" },
  { name: "Wheeler", seat: "Wheeler", region: "Panhandle", coverageStatus: "stub" },
  { name: "Wichita", seat: "Wichita Falls", region: "Rolling Plains", coverageStatus: "stub", notes: "Major city; Helen Farabee Centers is LMHA." },
  { name: "Wilbarger", seat: "Vernon", region: "Rolling Plains", coverageStatus: "stub" },
  { name: "Willacy", seat: "Raymondville", region: "Rio Grande Valley", coverageStatus: "stub" },
  { name: "Williamson", seat: "Georgetown", region: "Central Texas", coverageStatus: "stub", notes: "Fast-growing Austin suburb; Bluebonnet Trails Community Services is LMHA." },
  { name: "Wilson", seat: "Floresville", region: "San Antonio Metro", coverageStatus: "stub" },
  { name: "Winkler", seat: "Kermit", region: "West Texas", coverageStatus: "stub" },
  { name: "Wise", seat: "Decatur", region: "DFW Metroplex", coverageStatus: "stub" },
  { name: "Wood", seat: "Quitman", region: "East Texas", coverageStatus: "stub" },
  // Y
  { name: "Yoakum", seat: "Plains", region: "South Plains", coverageStatus: "stub" },
  { name: "Young", seat: "Graham", region: "Rolling Plains", coverageStatus: "stub" },
  // Z
  { name: "Zapata", seat: "Zapata", region: "Rio Grande Valley", coverageStatus: "stub" },
  { name: "Zavala", seat: "Crystal City", region: "South Texas", coverageStatus: "stub" },
]

// Verify count at build time (should be 254)
// TEXAS_COUNTIES.length === 254

export const TEXAS_REGIONS: TexasRegion[] = [
  "DFW Metroplex",
  "Houston Metro",
  "Central Texas",
  "San Antonio Metro",
  "South Texas",
  "Rio Grande Valley",
  "East Texas",
  "Piney Woods",
  "Gulf Coast",
  "Hill Country",
  "North Texas",
  "Rolling Plains",
  "South Plains",
  "Panhandle",
  "West Texas",
  "Trans-Pecos",
]

// Official statewide fallback resources for counties with no verified TMHL data
export const OFFICIAL_FALLBACKS = [
  {
    name: "Texas DSHS Mental Health Court Resources",
    url: "https://www.hhs.texas.gov/providers/mental-health-substance-use/adult-services",
    description: "DSHS adult mental health services — county-by-county LMHA directory and service locator.",
    verificationNote: "Official DSHS resource; confirm current URL before citing.",
  },
  {
    name: "Office of Court Administration — Mental Health Courts",
    url: "https://www.txcourts.gov/programs-services/problem-solving-courts/mental-health-courts/",
    description: "OCA listing of certified mental health courts by county with judge and contact information.",
    verificationNote: "Official OCA resource; listing may not be current — verify with local court clerk.",
  },
  {
    name: "Texas LMHA Directory (DSHS)",
    url: "https://www.hhs.texas.gov/providers/mental-health-substance-use/local-mental-health-authorities",
    description: "Full list of Local Mental Health Authorities (LMHAs) organized by region and county served.",
    verificationNote: "Official DSHS resource.",
  },
  {
    name: "Texas Judicial Branch — County Courts",
    url: "https://www.txcourts.gov/courts/county-courts-at-law/",
    description: "Directory of county courts at law, including those with mental health jurisdiction.",
    verificationNote: "Official Texas Judicial Branch resource.",
  },
  {
    name: "Texas 211 — Crisis Line Locator",
    url: "https://www.211texas.org/",
    description: "24/7 statewide referral service for mental health, crisis, and social services by county.",
    verificationNote: "Official 211 Texas resource.",
  },
  {
    name: "SAMHSA Behavioral Health Treatment Locator",
    url: "https://findtreatment.gov/",
    description: "Federal treatment locator — find mental health and substance use facilities by zip code.",
    verificationNote: "Federal SAMHSA resource.",
  },
]
