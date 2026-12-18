// TODO - pull these strings from a dynamic source

export function getGetPermissionsGroupsGqlQuery () {
  return `query GetPermissionsGroups {
            permissionGroups {
              id
            }
          }
         `
}

export function getGetBusinessesCustomersGqlQuery () {
  return `query BusinessCustomers ($sbi: ID!) {
            business(sbi: $sbi) {
              customers {
                      crn
                      role
              }
            }
          }
         `
}

export function getGetPaymentsGqlQuery () {
  return `query GetPayments($sbi: ID!, $userIp: String!) {
            business(sbi: $sbi) {
              payments(userIP: $userIp) {
                onHold
                payments {
                  reference
                  date
                  amount
                  currency
                  lineItems {
                    agreementNumber
                    amount
                    description
                    marketingYear
                    scheme
                  }
                }
              }
            }
          }
         `
}

export function getGetCustomerBusinessesGqlQuery () {
  return `query Query ($crn: ID!) {
            customer(crn: $crn) {
              businesses {
                name
              }
              crn
              personId
            }
          }

         `
}

export function getGetCustomersBusinessPermissionsGroupsGqlQuery () {
  return `query PermissionGroups($crn: ID!, $sbi: ID!) {
            customer(crn: $crn) {
              crn
              business(sbi: $sbi) {
                role
                permissionGroups {
                  level
                  id
                }
              }
            }
          }
         `
}

export function getGetLandCoversGqlQuery () {
  return `query GetLandCovers($sbi: ID!, $sheetId: ID!, $parcelId: ID!) {
            business(sbi: $sbi) {
              land {
                parcelCovers(sheetId: $sheetId, parcelId: $parcelId) {
                  area
                  code
                  id
                  isBpsEligible
                  name
                }
              }
            }
          }
         `
}

export function getGetLandUsesGqlQuery () {
  return `query GetLandUses($sbi: ID!, $sheetId: ID!, $parcelId: ID!) {
            business(sbi: $sbi) {
              land {
                parcelLandUses(sheetId: $sheetId, parcelId: $parcelId) {
                  code
                  startDate
                  endDate
                  insertDate
                  deleteDate
                  area
                  length
                  type
                  campaign
                }
              }
            }
          }
         `
}

export function getCountriesCurrenciesGqlQuery () {
  return `query ReferenceData {
              referenceData {
                countriesCurrencies {
                  code
                  currency
                }
              }
            }
         `
}

export function getGetAgreementsGqlQuery () {
  return `query Agreements ($sbi: ID!) {
              business(sbi: $sbi) {
                  agreements {
                      contractId
                      name
                      status
                      contractType
                      schemeYear
                      startDate
                      endDate
                      paymentSchedules {
                          optionCode
                          optionDescription
                          commitmentGroupStartDate
                          commitmentGroupEndDate
                          year
                          sheetName
                          parcelName
                          actionArea
                          actionMTL
                          actionUnits
                          parcelTotalArea
                          startDate
                          endDate
                      }
                  }
              }
          }
         `
}

export function getGetBusinessBankAccountsGqlQuery () {
  return `query BankAccounts($sbi: ID!) {
            business(sbi: $sbi) {
              bankAccounts {
                number
                currency
              }
            }
          }
         `
}

export function getGetLegalStatusesGqlQuery () {
  return `query ReferenceData {
              referenceData {
                legalStatuses {
                  code
                  description
                }
              }
            }
         `
}

export function getGetApplicationsGqlQuery () {
  return `query Applications($sbi: ID!) {
            business(sbi: $sbi) {
              applications {
                sbi
                id
                subjectId
                year
                name
                moduleCode
                scheme
                statusCodeP
                statusCodeS
                status
                submissionDate
                portalStatusP
                portalStatusS
                portalStatus
                active
                transitionId
                transitionName
                agreementReferences
                transitionHistory {
                  id
                  name
                  timestamp
                  checkStatus
                }
              }
            }
          }
         `
}

export function getCreateBusinessGqlMutation (crn) {
  return `mutation {
            createBusiness(input:{crn:${crn}, name:"AcmeFarmsLtd",vat:"GB123456789",traderNumber:"TR12345",vendorNumber:"VN67890",address:{withoutUprn:{line1:"1 Farm Lane",line2:"Rural Area",city:"Farmville",postalCode:"FV1 2AB",country:"UK"}},correspondenceAddress:{withoutUprn:{line1:"POBox123",city:"Farmville",postalCode:"FV12AB",country:"UK"}},typeCode:2,email:{address:"info@acmefarms.co.uk"},correspondenceEmail:{address:"correspondence@acmefarms.co.uk"},phone:{landline:"+441234567890",mobile:"+441234567891"},correspondencePhone:{landline:"+441234567892"},legalStatusCode:1,registrationNumbers:{companiesHouse:"12345678",charityCommission:"87654321"},landConfirmed:true,dateStartedFarming:"2021-05-27T12:46:17.305Z"}
            ){
              success
              business {
                info {
                  address {
                    buildingName
                    buildingNumberRange
                    city
                    country
                    pafOrganisationName
                    line1
                    line2
                    line3
                    line4
                    line5
                    flatName
                    street
                    county
                    postalCode
                    uprn
                    dependentLocality
                    doubleDependentLocality
                    typeId
                  }
                  correspondenceAddress {
                    line1
                    line2
                    line3
                    line4
                    pafOrganisationName
                    line5
                    buildingNumberRange
                    buildingName
                    flatName
                    street
                    city
                    county
                    postalCode
                    country
                    uprn
                    dependentLocality
                    doubleDependentLocality
                    typeId
                  }
                  name
                  reference
                  vat
                  traderNumber
                  vendorNumber
                  isCorrespondenceAsBusinessAddress
                  email {
                    address
                    validated
                  }
                  correspondenceEmail {
                    address
                    validated
                  }
                  phone {
                    mobile
                    landline
                  }
                  correspondencePhone {
                    mobile
                    landline
                  }
                  legalStatus {
                    code
                    type
                  }
                  type {
                    code
                    type
                  }
                  registrationNumbers {
                    companiesHouse
                    charityCommission
                  }
                  landConfirmed
                  dateStartedFarming
                }
              }
            }
          }
         `
}

export function getUpdateBusinessNameGqlMutation (sbi) {
  return `mutation {
            updateBusinessName(input: {sbi: "${sbi}",name: "newname"}) {
              success
              business {
                sbi
              }
            }
          }
         `
}

export function getCreateBusinessBankAccountGqlMutation (
  bankSbi,
  bankCrn,
  bankAccountHolderName,
  bankAccountNumber,
  bankName,
  bankSortCode,
  bankCurrency
) {
  return `mutation {
            createBusinessCustomerBankDetails(input: { sbi: "${bankSbi}", crn: "${bankCrn}", account: { ukBusiness: {accountHolderName: "${bankAccountHolderName}", accountNumber: "${bankAccountNumber}", bankName: "${bankName}", sortCode: "${bankSortCode}", currency: ${bankCurrency}}}}) {
              ... on BankDetailsSubmitted {
                success
              }
              ... on BankDetailsValidationFailed {
                message
                attemptsRemaining
              }
              ... on BankDetailsLocked {
                message
              }
            }
          }
         `
}

export function getUpdatePersonGqlMutation (crn) {
  return `mutation {
            updateCustomerAddress(input: { crn: "${crn}", address: {buildingName: null, buildingNumberRange: null, city: null, country: null, county: null, dependentLocality: null, doubleDependentLocality: null, flatName: null, line1: null, line2: null, line3: null, line4: null, line5: null, pafOrganisationName: null, postalCode: null, street: null, uprn: null } }) {
              customer {
                personId
                info {
                  address {
                    pafOrganisationName
                    line1
                    line2
                    line3
                    line4
                    line5
                    buildingNumberRange
                    buildingName
                    flatName
                    street
                    city
                    county
                    postalCode
                    country
                    uprn
                    dependentLocality
                    doubleDependentLocality
                    typeId
                  }
                }
              }
              success
            }
          }
         `
}

export function getGetCphGqlQuery () {
  return `query GetCph($sbi: ID!) {
            business(sbi: $sbi) {
              countyParishHoldings {
                address
                cphNumber
                endDate
                parish
                species
                startDate
                xCoordinate
                yCoordinate
              }
            }
          }
         `
}

export function getGetLandParcelsGqlQuery () {
  return `query GetLandParcels($sbi: ID!) {
            business(sbi: $sbi) {
              land {
                parcels {
                  area
                  id
                  parcelId
                  pendingDigitisation
                  sheetId
                }
              }
            }
          }
         `
}

export function getGetLandCoverSummaryGqlQuery () {
  return `query GetLandCoverSummary($sbi: ID!) {
            business(sbi: $sbi) {
              land {
                summary {
                  arableLandArea
                  permanentCropsArea
                  permanentGrasslandArea
                  totalArea
                  totalParcels
                }
              }
            }
          }
         `
}

export function getGetMessagesGqlQuery () {
  return `query BusinessMessages($crn: ID!, $sbi: ID!) {
            customer(crn: $crn) {
              personId
              crn
              business(sbi: $sbi) {
                messages {
                  id
                  subject
                  date
                  body
                  read
                  deleted
                }
              }
            }
          }
         `
}

export function getGetAuthorisationsGqlQuery () {
  return `query Customer ($crn: ID!, $sbi: ID!) {
            customer(crn: $crn) {
              crn
              business(sbi: $sbi) {
                role
                permissionGroups {
                  level
                  id
                }
              }
            }
          }
         `
}

export function getGetAuthenticateQuestionsGqlQuery () {
  return `query Customer ($crn: ID!) {
            customer(crn: $crn) {
              crn
              authenticationQuestions {
                isFound
                updatedAt
                memorableDate
                memorableEvent
                memorableLocation
              }
            }
          }
         `
}

export function getGetCustomerDetailsGqlQuery () {
  return `query GetCustomerDetails($crn: ID!) {
            customer(crn: $crn) {
              crn
              personId
              info {
                name {
                  title
                  otherTitle
                  first
                  middle
                  last
                }
                dateOfBirth
                phone {
                  mobile
                  landline
                }
                email {
                  address
                  validated
                }
                status {
                  locked
                  confirmed
                  deactivated
                }
                address {
                  pafOrganisationName
                  line1
                  line2
                  line3
                  line4
                  line5
                  buildingNumberRange
                  buildingName
                  flatName
                  street
                  city
                  county
                  postalCode
                  country
                  uprn
                  dependentLocality
                  doubleDependentLocality
                  typeId
                }
                doNotContact
                personalIdentifiers
              }
            }
          }
         `
}

export function getToggleBusinessLockGqlQuery () {
  return `mutation UnlockBusiness ($input: UpdateBusinessLockUnlockInput!) {
                  updateBusinessUnlock(input: $input) {
                      success
                      business {
                          sbi
                          info {
                              status {
                                  locked
                              }
                          }
                      }
                  }
        }
        `
}

export function getGetBusinessDetailsGqlQuery () {
  return `query GetBusinessDetails($sbi: ID!) {
            business(sbi: $sbi) {
              info {
                additionalBusinessActivities {
                  code
                  type
                }
                additionalSbis
                address {
                  pafOrganisationName
                  line1
                  line2
                  line3
                  line4
                  line5
                  buildingNumberRange
                  buildingName
                  flatName
                  street
                  city
                  county
                  postalCode
                  country
                  uprn
                  dependentLocality
                  doubleDependentLocality
                  typeId
                }
                correspondenceAddress {
                  pafOrganisationName
                  line1
                  line2
                  line3
                  line4
                  line5
                  buildingNumberRange
                  buildingName
                  flatName
                  street
                  city
                  county
                  postalCode
                  country
                  uprn
                  dependentLocality
                  doubleDependentLocality
                  typeId
                }
                correspondenceEmail {
                  address
                  validated
                }
                correspondencePhone {
                  mobile
                  landline
                }
                dateStartedFarming
                email {
                  address
                  validated
                }
                hasAdditionalBusinessActivities
                name
                reference
                vat
                traderNumber
                vendorNumber
                isCorrespondenceAsBusinessAddress
                phone {
                  mobile
                  landline
                }
                legalStatus {
                  code
                  type
                }
                type {
                  code
                  type
                }
                registrationNumbers {
                  companiesHouse
                  charityCommission
                }
                lastUpdated
                isFinancialToBusinessAddress
                hasLandInNorthernIreland
                hasLandInScotland
                hasLandInWales
                landConfirmed
                isAccountablePeopleDeclarationCompleted
                status {
                  locked
                  confirmed
                  deactivated
                }
              }
              organisationId
              sbi
            }
          }
         `
}

export function getBusinessSearchGqlQuery () {
  return `query BusinessSearch(
              $searchString: String!
              $searchType: BusinessSearchFieldType!
              $pagination: Pagination
            ) {
              businessSearch(searchString: $searchString, searchType: $searchType, pagination: $pagination) {
                results {
                  organisationId
                  sbi
                  name
                  additionalSbis
                  isFinancialToBusinessAddress
                  isCorrespondenceAsBusinessAddress
                  landConfirmed
                  lastUpdated
                  status {
                    locked
                    confirmed
                    deactivated
                  }
                  address {
                    pafOrganisationName
                    line1
                    line2
                    line3
                    line4
                    line5
                    buildingNumberRange
                    buildingName
                    flatName
                    street
                    city
                    county
                    postalCode
                    country
                    uprn
                    dependentLocality
                    doubleDependentLocality
                    typeId
                  }
                  correspondenceAddress {
                    line1
                    postalCode
                  }
                }
                pageInfo {
                  number
                  size
                  totalPages
                  totalElements
                }
              }
            }
         `
}

export function getCustomerSearchGqlQuery () {
  return `query CustomerSearch(
              $searchString: String!
              $searchType: CustomerSearchFieldType!
              $pagination: Pagination
            ) {
              customerSearch(searchString: $searchString, searchType: $searchType, pagination: $pagination) {
                results {
                  personId
                  crn
                  fullName
                  personalIdentifiers
                  nationalInsuranceNumber
                  email
                  status {
                    locked
                    confirmed
                    deactivated
                  }
                  address {
                    pafOrganisationName
                    line1
                    line2
                    line3
                    line4
                    line5
                    buildingNumberRange
                    buildingName
                    flatName
                    street
                    city
                    county
                    postalCode
                    country
                    uprn
                    dependentLocality
                    doubleDependentLocality
                    typeId
                  }
                }
                pageInfo {
                  number
                  size
                  totalPages
                  totalElements
                }
              }
            }
         `
}

export function getPermittedFunctionsGqlQuery () {
  return `query PermittedFunctions($functions: [String!]!, $sbi: ID!) {
            business(sbi: $sbi) {
              permittedFunctions(functions: $functions) {
                name
                permitted
              }
            }
          }
         `
}

export function getIsCustomerEmailRegisteredGqlQuery () {
  return `query Query($email: String!) {
            isCustomerEmailRegistered(email: $email)
          }
         `
}

export function getUpdateCustomerEmailGqlMutation () {
  return `mutation UpdateCustomerEmail($input: UpdateCustomerEmailInput!) {
            updateCustomerEmail(input: $input) {
              success
            }
          }
         `
}

export function getUpdateLockCustomerGqlMutation () {
  return `mutation UpdateLockCustomer($input: UpdateLockCustomerInput!) {
            updateLockCustomer(input: $input) {
              success
            }
          }
         `
}

export function getUpdateUnlockCustomerGqlMutation () {
  return `mutation UpdateUnlockCustomer($input: UpdateUnlockCustomerInput!) {
            updateUnlockCustomer(input: $input) {
              success
            }
          }
         `
}

export function getDeactivateCustomerGqlMutation () {
  return `mutation updateDeactivateCustomer($input: UpdateDeactivateCustomerInput!) {
                updateDeactivateCustomer(input: $input) {
                  success
                }
              }
         `
}

export function getDeactivateBusinessGqlMutation () {
  return `mutation DeactivateBusiness($input: UpdateBusinessDeactivateInput!)
          {
            updateBusinessDeactivate(input: $input)
            {
              success
              business
              {
                sbi
                info
                {
                  status
                  {
                    deactivated
                  }
                }
              }
            }
          }
         `
}

export function getReactivateBusinessGqlMutation () {
  return `mutation UpdateBusinessReactivate ($input: UpdateBusinessReactivateInput!)
          {
            updateBusinessReactivate(input: $input)
            {
              success
              business
              {
                sbi
                info
                {
                  status
                  {
                    deactivated
                  }
                }
              }
            }
          }
         `
}

export function getUpdateCustomerAuthenticationQuestionsGqlMutation () {
  return `mutation UpdateCustomerAuthenticationQuestions ($input: UpdateCustomerAuthenticationQuestionsInput!)
          {
            updateCustomerAuthenticationQuestions(input: $input)
            {
              success
              customer {
                authenticationQuestions {
                  isFound
                  updatedAt
                  memorableDate
                  memorableEvent
                  memorableLocation
                }
              }
            }
          }
         `
}

export function getCreateCustomerGqlMutation () {
  return `mutation createCustomer($input: CreateCustomerInput!) {
                createCustomer(input: $input) {
                  success
                  customer {
                    personId
                    crn
                  }
                }
              }
         `
}

export function getDeleteCustomerGqlMutation () {
  return `mutation DeleteCustomerFromBusiness($input: DeleteCustomerFromBusinessInput!) {
            deleteCustomerFromBusiness(input: $input) {
              success
              errorString
            }
          }
         `
}

export function getAddCustomerGqlMutation () {
  return `mutation AddCustomerToBusiness($input: CustomerPermissionsAndRelationshipToBusinessInput!) {
            addCustomerToBusiness(input: $input) {
              success
              errorString
            }
          }
         `
}

export function getDuplicateCustomerGqlQuery () {
  return `query CustomerDuplicate($input: CustomerDuplicateInput!) {
            customerDuplicate(input: $input) {
              crn
              first
              last
              dateOfBirth
              personId
              phone {
                landline
                mobile
              }
            }
          }
         `
}
