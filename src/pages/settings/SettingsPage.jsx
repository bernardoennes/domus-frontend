import { Buildings, IdentificationBadge, SlidersHorizontal, UserCircle, UsersThree } from '@phosphor-icons/react'
import Header from '../../components/Header/Header.jsx'
import BrickLoader from '../../components/BrickLoader/BrickLoader.jsx'
import SettingsSidebar from '../../components/settings/SettingsSidebar/SettingsSidebar.jsx'
import AccountSection from '../../components/settings/AccountSection/AccountSection.jsx'
import CommonAreasSection from '../../components/settings/CommonAreasSection/CommonAreasSection.jsx'
import ResidentsSection from '../../components/settings/ResidentsSection/ResidentsSection.jsx'
import EmployeesSection from '../../components/settings/EmployeesSection/EmployeesSection.jsx'
import PreferencesSection from '../../components/settings/PreferencesSection/PreferencesSection.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useSettingsPageState } from './hooks/useSettingsPageState.js'
import styles from './SettingsPage.module.css'

const sectionDefinitions = [
  { id: 'account', label: 'Minha conta', group: 'settings', icon: UserCircle },
  { id: 'preferences', label: 'Preferências', group: 'settings', icon: SlidersHorizontal },
  { id: 'areas', label: 'Áreas comuns', group: 'management', icon: Buildings },
  { id: 'residents', label: 'Moradores', group: 'management', icon: UsersThree },
    { id: 'employees', label: 'Funcionários', group: 'management', icon: IdentificationBadge },
  ]

export default function SettingsPage() {
  const { user, membership } = useAuth()
  const {
    activeSection,
    setActiveSection,
    profile,
    canManage,
    commonAreas,
    residents,
    isLoading,
    areasError,
    createArea,
    isCreatingArea,
    deleteArea,
    isRemovingArea,
    updateArea,
    isUpdatingArea,
    residentsError,
    createResident,
    isCreatingResident,
    deleteResident,
    isRemovingResident,
    employees,
    employeesError,
    createEmployee,
    isCreatingEmployee,
    deleteEmployee,
    isRemovingEmployee,
    updateResident,
    isUpdatingResident,
    updateEmployee,
    isUpdatingEmployee,
  } =  useSettingsPageState({ user, membership })

  const visibleSections = canManage
    ? sectionDefinitions
    : sectionDefinitions.filter((section) => ['account', 'preferences'].includes(section.id))

  const renderSelectedSection = () => {
    switch (activeSection) {
      case 'preferences':
        return <PreferencesSection />
      case 'areas':
        return (
          <CommonAreasSection
            items={commonAreas}
            error={areasError}
            canManage={canManage}
            hideTitleOnMobile={visibleSections.length > 1}
            onCreate={createArea}
            isCreating={isCreatingArea}
            onRemove={deleteArea}
            isRemoving={isRemovingArea}
            onUpdate={updateArea}
            isUpdating={isUpdatingArea}
          />
        )
      case 'residents':
        return (
          <ResidentsSection
            items={residents}
            error={residentsError}
            canManage={canManage}
            hideTitleOnMobile={visibleSections.length > 1}
            onCreate={createResident}
            isCreating={isCreatingResident}
            onRemove={deleteResident}
            isRemoving={isRemovingResident}
            onUpdate={updateResident}
            isUpdating={isUpdatingResident}
          />
        )
      case 'employees':
        return (
          <EmployeesSection
            items={employees}
            error={employeesError}
            canManage={canManage}
            hideTitleOnMobile={visibleSections.length > 1}
            onCreate={createEmployee}
            isCreating={isCreatingEmployee}
            onRemove={deleteEmployee}
            isRemoving={isRemovingEmployee}
            onUpdate={updateEmployee}
            isUpdating={isUpdatingEmployee}
          />
        )
      case 'account':
      default:
        return (
          <AccountSection
            profile={profile}
            hideTitleOnMobile={visibleSections.length > 1}
          />
        )
    }
  }

  return (
    <div className={styles.pageShell}>
      <Header
        userName={profile?.name ?? 'Usuário'}
        accessType={profile?.access_type ?? 'Não definido'}
        isSettingsPage
      />

      <div className={styles.settingsLayout}>
        {visibleSections.length > 1 && (
          <SettingsSidebar
            items={visibleSections}
            activeItem={activeSection}
            onSelect={setActiveSection}
          />
        )}

        <main
          className={`${styles.content} ${
            ['areas', 'residents', 'employees'].includes(activeSection) ? styles.listContent : ''
          }`}
        >
          {isLoading
            ? <div className={styles.loadingState}><BrickLoader /></div>
            : renderSelectedSection()}
        </main>
      </div>
    </div>
  )
}
